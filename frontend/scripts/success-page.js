function getQueryParam(key) {
  return new URLSearchParams(window.location.search).get(key) || "";
}

function buildWhatsAppLink(number, message) {
  const digits = (number || "").replace(/\D/g, "");
  if (!digits) return "#";
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

const orderCode = getQueryParam("order_code");
const adminWa = getQueryParam("wa");

document.getElementById("orderCode").textContent = orderCode || "-";
document.getElementById("waButton").href = buildWhatsAppLink(
  adminWa,
  `Halo Admin, saya ingin konfirmasi pesanan ${orderCode || ""}.`
);
