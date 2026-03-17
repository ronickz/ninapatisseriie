import Papa from "papaparse";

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

function getCsvUrl() {
  const directUrl = import.meta.env.VITE_GOOGLE_SHEET_CSV_URL;
  const sheetId = import.meta.env.VITE_GOOGLE_SHEET_ID;
  const gid = import.meta.env.VITE_GOOGLE_SHEET_GID;

  if (directUrl) {
    return directUrl;
  }

  if (sheetId) {
    const query = new URLSearchParams({ tqx: "out:csv" });

    if (gid) {
      query.set("gid", gid);
    }

    return `https://docs.google.com/spreadsheets/d/${sheetId}/gviz/tq?${query.toString()}`;
  }

  throw new Error(
    "Falta configurar VITE_GOOGLE_SHEET_ID o VITE_GOOGLE_SHEET_CSV_URL"
  );
}

function normalizeRow(row, index) {
  const name = String(row.nombre ?? row.name ?? "").trim();
  const category = normalizeCategory(row.categoria ?? row.category);
  const price = parsePrice(row.precio ?? row.price);
  const image = String(row.img ?? row.image ?? "").trim();

  if (!name || !category || !image || !Number.isFinite(price)) {
    return null;
  }

  return {
    id: `${toSlug(name)}-${index}`,
    name,
    category,
    price,
    image
  };
}

export async function getProductsFromSheet() {
  const response = await fetch(getCsvUrl(), { cache: "no-store" });

  if (!response.ok) {
    throw new Error("No se pudo leer el spreadsheet de Google.");
  }

  const csvText = await response.text();
  const { data, errors } = Papa.parse(csvText, {
    header: true,
    skipEmptyLines: true,
    transformHeader: (header) =>
      header
        .replace(/^\ufeff/, "")
        .trim()
        .toLowerCase()
  });

  if (errors.length > 0) {
    throw new Error("Error al parsear el CSV del spreadsheet.");
  }

  return data.map(normalizeRow).filter(Boolean);
}
