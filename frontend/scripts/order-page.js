const state = {
  pageData: null,
  submitting: false,
};

const rupiah = new Intl.NumberFormat("id-ID", {
  style: "currency",
  currency: "IDR",
  maximumFractionDigits: 0,
});

function getSlug() {
  const pathParts = window.location.pathname.split("/").filter(Boolean);
  const orderIdx = pathParts.indexOf("order");
  if (orderIdx >= 0 && pathParts[orderIdx + 1]) {
    return pathParts[orderIdx + 1];
  }
  return new URLSearchParams(window.location.search).get("slug") || "";
}

function qs(id) {
  return document.getElementById(id);
}

function setVisible(id, visible) {
  qs(id).classList.toggle("hidden", !visible);
}

function showUnavailable() {
  window.location.href = "/order/unavailable/";
}

function normalizedDigits(value) {
  return (value || "").replace(/\D/g, "");
}

function validateForm() {
  const values = {
    name: qs("name").value.trim(),
    whatsapp: qs("whatsapp").value.trim(),
    address: qs("address").value.trim(),
    shipping_method_id: document.querySelector("input[name='shipping_method_id']:checked")?.value || "",
    payment_method_id: document.querySelector("input[name='payment_method_id']:checked")?.value || "",
  };

  const errors = {};
  if (values.name.length < 3) errors.name = "Nama minimal 3 karakter.";
  const waDigits = normalizedDigits(values.whatsapp);
  if (!waDigits) errors.whatsapp = "Nomor WhatsApp wajib diisi.";
  else if (waDigits.length < 10) errors.whatsapp = "Nomor WhatsApp minimal 10 digit.";
  else if (!waDigits.startsWith("08")) errors.whatsapp = "Gunakan format nomor lokal, diawali 08.";
  if (values.address.length < 10) errors.address = "Alamat minimal 10 karakter.";
  if (!values.shipping_method_id) errors.shipping_method_id = "Pilih metode pengiriman.";
  if (!values.payment_method_id) errors.payment_method_id = "Pilih metode pembayaran.";

  document.querySelectorAll("[data-error-for]").forEach((el) => {
    const field = el.getAttribute("data-error-for");
    el.textContent = errors[field] || "";
  });

  ["name", "whatsapp", "address"].forEach((field) => {
    const input = qs(field);
    input.classList.toggle("field-error", Boolean(errors[field]));
  });

  return { valid: Object.keys(errors).length === 0, values };
}

function buildOptions(targetId, options, fieldName) {
  const target = qs(targetId);
  target.innerHTML = "";
  options.forEach((opt, index) => {
    const label = document.createElement("label");
    label.className = "radio-card";
    label.innerHTML = `
      <input name="${fieldName}" value="${opt.id}" type="radio" ${index === 0 ? "checked" : ""} />
      <span class="radio-card-content">
        <span>
          <strong>${opt.name}</strong><br />
          <small class="muted">${opt.description || ""}</small>
        </span>
        <strong>${rupiah.format(opt.price || 0)}</strong>
      </span>
    `;
    target.appendChild(label);
  });
}

function renderPage(data) {
  state.pageData = data;
  const item = data.item || {};
  qs("productImage").src = item.image_url || "";
  qs("productImage").style.display = item.image_url ? "block" : "none";
  qs("productName").textContent = item.name || "-";
  qs("productVariant").textContent = item.variant || "-";
  qs("productQty").textContent = `Qty: ${item.qty || 1}`;
  qs("productPrice").textContent = rupiah.format(item.price || 0);
  buildOptions("shippingOptions", data.shipping_methods || [], "shipping_method_id");
  buildOptions("paymentOptions", data.payment_methods || [], "payment_method_id");
  updateTotal();

  setVisible("pageLoading", false);
  setVisible("pageError", false);
  setVisible("orderContent", true);
  setVisible("bottomBar", true);
}

function updateTotal() {
  const item = state.pageData?.item || {};
  const shippingId = document.querySelector("input[name='shipping_method_id']:checked")?.value;
  const shipping = (state.pageData?.shipping_methods || []).find((s) => String(s.id) === String(shippingId));
  const total = (item.price || 0) * (item.qty || 1) + (shipping?.price || 0);
  qs("totalPrice").textContent = rupiah.format(total);
}

async function fetchPageData(slug) {
  const res = await fetch(`/api/public/page/${encodeURIComponent(slug)}`);
  if (res.status === 404 || res.status === 410) return null;
  if (!res.ok) throw new Error("failed-fetch-page");
  return res.json();
}

async function submitOrder(slug) {
  const { valid, values } = validateForm();
  if (!valid || state.submitting) return;

  state.submitting = true;
  qs("submitButton").disabled = true;
  qs("submitButton").textContent = "Memproses...";
  qs("submitError").textContent = "";

  try {
    const payload = {
      slug,
      customer_name: values.name,
      customer_whatsapp: normalizedDigits(values.whatsapp),
      address: values.address,
      landmark: qs("landmark").value.trim(),
      notes: qs("notes").value.trim(),
      shipping_method_id: values.shipping_method_id,
      payment_method_id: values.payment_method_id,
    };

    const res = await fetch("/api/public/order", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (!res.ok) {
      if (res.status === 422) {
        const body = await res.json();
        const fieldErrors = body?.errors || {};
        Object.keys(fieldErrors).forEach((key) => {
          const errorEl = document.querySelector(`[data-error-for="${key}"]`);
          if (errorEl) errorEl.textContent = fieldErrors[key];
        });
        throw new Error("validation");
      }
      throw new Error("submit-failed");
    }

    const body = await res.json();
    const params = new URLSearchParams({
      order_code: body.order_code || body.order_id || "",
      wa: body.whatsapp_admin || "",
    });
    window.location.href = `/order/success/?${params.toString()}`;
  } catch (err) {
    if (err.message !== "validation") {
      qs("submitError").textContent = "Gagal mengirim pesanan. Coba lagi.";
    }
  } finally {
    state.submitting = false;
    qs("submitButton").disabled = false;
    qs("submitButton").textContent = "Konfirmasi Pesanan";
  }
}

async function init() {
  const slug = getSlug();
  if (!slug) {
    showUnavailable();
    return;
  }

  try {
    const data = await fetchPageData(slug);
    if (!data || data.active === false) {
      showUnavailable();
      return;
    }
    renderPage(data);
  } catch {
    setVisible("pageLoading", false);
    setVisible("pageError", true);
  }

  qs("shippingOptions").addEventListener("change", updateTotal);
  qs("submitButton").addEventListener("click", () => submitOrder(slug));
  qs("checkoutForm").addEventListener("submit", (event) => {
    event.preventDefault();
    submitOrder(slug);
  });
}

init();
