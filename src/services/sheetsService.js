function normalizeCategory(rawCategory) {
  const value = String(rawCategory ?? "")
    .trim()
    .toLowerCase();

  if (value.includes("dulce")) {
    return "dulce";
  }

  if (value.includes("salado")) {
    return "salado";
  }

  return "";
}

function parsePrice(rawPrice) {
  const source = String(rawPrice ?? "").trim();

  if (!source) {
    return Number.NaN;
  }

  const cleaned = source.replace(/[^\d.,-]/g, "");
  const normalized = cleaned.includes(",")
    ? cleaned.replace(/\./g, "").replace(",", ".")
    : cleaned;
  const amount = Number(normalized);

  return Number.isFinite(amount) ? amount : Number.NaN;
}

function toSlug(value) {
  return String(value)
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function buildStableId(name, category, price, image) {
  const source = `${name}|${category}|${price}|${image}`;
  let hash = 0;

  for (let index = 0; index < source.length; index += 1) {
    hash = (hash * 31 + source.charCodeAt(index)) | 0;
  }

  return `${toSlug(name)}-${Math.abs(hash)}`;
}

function getSheetEndpoint() {
  const directUrl = import.meta.env.VITE_GOOGLE_SHEET_GVIZ_URL;
  const sheetId = import.meta.env.VITE_GOOGLE_SHEET_ID;

  if (directUrl) {
    return directUrl;
  }

  if (sheetId) {
    return `https://docs.google.com/spreadsheets/d/${sheetId}/gviz/tq`;
  }

  throw new Error(
    "Falta configurar VITE_GOOGLE_SHEET_ID o VITE_GOOGLE_SHEET_GVIZ_URL"
  );
}

function getSheetGid() {
  return import.meta.env.VITE_GOOGLE_SHEET_GID;
}

function sanitizePageSize(pageSize) {
  const parsed = Number(pageSize);

  if (!Number.isFinite(parsed)) {
    return 6;
  }

  return Math.min(Math.max(Math.round(parsed), 1), 30);
}

function sanitizePage(page) {
  const parsed = Number(page);

  if (!Number.isFinite(parsed) || parsed < 1) {
    return 1;
  }

  return Math.round(parsed);
}

function buildWhereClause(category) {
  const conditions = ["A is not null"];

  if (category === "dulce" || category === "salado") {
    conditions.push(`lower(B) contains '${category}'`);
  }

  return ` where ${conditions.join(" and ")}`;
}

function buildProductsQuery({ category, page, pageSize }) {
  const safePage = sanitizePage(page);
  const safePageSize = sanitizePageSize(pageSize);
  const offset = (safePage - 1) * safePageSize;

  return `select A, B, C, D${buildWhereClause(
    category
  )} limit ${safePageSize} offset ${offset}`;
}

function buildCountQuery({ category }) {
  return `select count(A)${buildWhereClause(category)}`;
}

function parseGvizPayload(rawText) {
  const jsonStart = rawText.indexOf("{");
  const jsonEnd = rawText.lastIndexOf("}");

  if (jsonStart === -1 || jsonEnd === -1) {
    throw new Error("No se pudo interpretar la respuesta de Google Sheets.");
  }

  const payload = JSON.parse(rawText.slice(jsonStart, jsonEnd + 1));

  if (payload.status !== "ok") {
    throw new Error("Google Sheets devolvio un error al consultar datos.");
  }

  return payload.table;
}

function buildQueryUrl(query) {
  const url = new URL(getSheetEndpoint());
  const gid = getSheetGid();

  url.searchParams.set("tqx", "out:json");
  url.searchParams.set("tq", query);

  if (gid) {
    url.searchParams.set("gid", gid);
  }

  return url.toString();
}

async function runSheetQuery(query, signal) {
  const response = await fetch(buildQueryUrl(query), {
    cache: "no-store",
    signal
  });

  if (!response.ok) {
    throw new Error("No se pudo leer el spreadsheet de Google.");
  }

  const text = await response.text();
  return parseGvizPayload(text);
}

function readCell(row, index) {
  return row?.c?.[index]?.v;
}

function normalizeRow(row) {
  const name = String(readCell(row, 0) ?? "").trim();
  const category = normalizeCategory(readCell(row, 1));
  const price = parsePrice(readCell(row, 2));
  const image = String(readCell(row, 3) ?? "").trim();

  if (!name || !category || !image || !Number.isFinite(price)) {
    return null;
  }

  return {
    id: buildStableId(name, category, price, image),
    name,
    category,
    price,
    image
  };
}

export async function getProductsPageFromSheet({
  category,
  page,
  pageSize,
  signal
}) {
  const table = await runSheetQuery(
    buildProductsQuery({ category, page, pageSize }),
    signal
  );

  return (table.rows ?? []).map(normalizeRow).filter(Boolean);
}

export async function getProductsCountFromSheet({ category, signal }) {
  const table = await runSheetQuery(buildCountQuery({ category }), signal);
  const value = Number(readCell(table.rows?.[0], 0) ?? 0);

  return Number.isFinite(value) ? value : 0;
}
