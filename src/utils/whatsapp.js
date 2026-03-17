import { formatCurrency } from "./currency";

const BASE_GREETING = "Hola Mica, me interesa comprar  estos combos:";

export function buildCheckoutMessage(items, totalAmount) {
  const lines = items.map(
    (item) =>
      `- ${item.name} x${item.quantity} (${formatCurrency(
        item.price * item.quantity
      )})`
  );

  return [
    BASE_GREETING,
    "",
    ...lines,
    "",
    `Total estimado: ${formatCurrency(totalAmount)}`
  ].join("\n");
}

export function sanitizeWhatsAppNumber(number) {
  return String(number ?? "").replace(/\D/g, "");
}

export function createWhatsAppCheckoutLink(number, message) {
  const cleanNumber = sanitizeWhatsAppNumber(number);

  if (!cleanNumber) {
    return "";
  }

  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;
}
