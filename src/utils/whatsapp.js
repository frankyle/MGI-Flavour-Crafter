// src/utils/whatsapp.js
import {
  WHATSAPP_NUMBER,
  PAYMENT_NUMBER,
  PAYMENT_NAME,
  PAYMENT_METHODS,
  SHOP_LOCATION,
  CURRENCY,
} from "../config";

export const formatTsh = (n) => `${CURRENCY} ${Number(n).toLocaleString("en-US")}`;

// e.g. MGI-1208-4821  (day+month + 4 random digits)
export const generateOrderId = () => {
  const d = new Date();
  const dd = String(d.getDate()).padStart(2, "0");
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `MGI-${dd}${mm}-${rand}`;
};

export const buildOrderMessage = ({ orderId, customer, items, total }) => {
  const lines = [];
  lines.push(`🛒 *NEW ORDER ${orderId}*`);
  lines.push("");
  lines.push("*Customer*");
  lines.push(`Name: ${customer.name}`);
  lines.push(`Phone: ${customer.phone}`);
  lines.push(
    customer.deliveryMethod === "delivery"
      ? `Delivery to: ${customer.address}`
      : `Pickup at: ${SHOP_LOCATION}`
  );
  if (customer.notes) lines.push(`Notes: ${customer.notes}`);
  lines.push("");
  lines.push("*Items*");
  items.forEach((item, i) => {
    lines.push(
      `${i + 1}. ${item.name} × ${item.quantity} — ${formatTsh(item.price * item.quantity)}`
    );
  });
  lines.push("");
  lines.push(`*TOTAL: ${formatTsh(total)}*`);
  if (customer.deliveryMethod === "delivery") {
    lines.push("(Delivery fee not included — to be confirmed)");
  }
  lines.push("");
  lines.push("💳 *Payment*");
  lines.push(`${PAYMENT_METHODS}: ${PAYMENT_NUMBER} (${PAYMENT_NAME})`);
  lines.push("I will send the payment receipt here to confirm my order.");
  return lines.join("\n");
};

export const openWhatsApp = (message) => {
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank", "noopener,noreferrer");
};
