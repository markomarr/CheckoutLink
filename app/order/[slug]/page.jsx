"use client";

import { useEffect, useMemo, useState } from "react";
import { useParams, useRouter } from "next/navigation";

const rupiah = new Intl.NumberFormat("id-ID", {
  style: "currency",
  currency: "IDR",
  maximumFractionDigits: 0,
});

export default function OrderPage() {
  const params = useParams();
  const router = useRouter();
  const slug = params.slug;

  const [pageState, setPageState] = useState("loading");
  const [pageData, setPageData] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [errors, setErrors] = useState({});
  const [values, setValues] = useState({
    name: "",
    whatsapp: "",
    address: "",
    landmark: "",
    notes: "",
    shipping_method_id: "",
    payment_method_id: "",
  });

  useEffect(() => {
    let active = true;

    async function load() {
      try {
        const response = await fetch(`/api/public/page/${slug}`);
        if (response.status === 404 || response.status === 410) {
          router.replace("/order/unavailable");
          return;
        }
        if (!response.ok) {
          throw new Error("failed");
        }
        const data = await response.json();
        if (!active) return;
        setPageData(data);
        setValues((prev) => ({
          ...prev,
          shipping_method_id: data.shipping_methods?.[0]?.id || "",
          payment_method_id: data.payment_methods?.[0]?.id || "",
        }));
        setPageState("loaded");
      } catch {
        if (active) setPageState("error");
      }
    }

    load();
    return () => {
      active = false;
    };
  }, [slug, router]);

  const total = useMemo(() => {
    if (!pageData) return 0;
    const itemTotal = (pageData.item?.price || 0) * (pageData.item?.qty || 1);
    const shipping =
      pageData.shipping_methods?.find((m) => String(m.id) === String(values.shipping_method_id))
        ?.price || 0;
    return itemTotal + shipping;
  }, [pageData, values.shipping_method_id]);

  function onChange(event) {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));
  }

  function validate() {
    const nextErrors = {};
    const waDigits = values.whatsapp.replace(/\D/g, "");
    if (values.name.trim().length < 3) nextErrors.name = "Nama minimal 3 karakter.";
    if (!waDigits) nextErrors.whatsapp = "Nomor WhatsApp wajib diisi.";
    else if (waDigits.length < 10) nextErrors.whatsapp = "Nomor WhatsApp minimal 10 digit.";
    else if (!waDigits.startsWith("08")) nextErrors.whatsapp = "Gunakan format nomor lokal, diawali 08.";
    if (values.address.trim().length < 10) nextErrors.address = "Alamat minimal 10 karakter.";
    if (!values.shipping_method_id) nextErrors.shipping_method_id = "Pilih metode pengiriman.";
    if (!values.payment_method_id) nextErrors.payment_method_id = "Pilih metode pembayaran.";
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  async function onSubmit(event) {
    event.preventDefault();
    if (!validate() || submitting) return;

    setSubmitting(true);
    setSubmitError("");

    try {
      const response = await fetch("/api/public/order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          slug,
          customer_name: values.name.trim(),
          customer_whatsapp: values.whatsapp.replace(/\D/g, ""),
          address: values.address.trim(),
          landmark: values.landmark.trim(),
          notes: values.notes.trim(),
          shipping_method_id: values.shipping_method_id,
          payment_method_id: values.payment_method_id,
        }),
      });

      if (response.status === 422) {
        const body = await response.json();
        setErrors((prev) => ({ ...prev, ...body.errors }));
        return;
      }
      if (!response.ok) throw new Error("failed-submit");

      const body = await response.json();
      const search = new URLSearchParams({
        order_code: body.order_code || "",
        wa: body.whatsapp_admin || "",
      });
      router.push(`/order/success?${search.toString()}`);
    } catch {
      setSubmitError("Gagal mengirim pesanan. Coba lagi.");
    } finally {
      setSubmitting(false);
    }
  }

  if (pageState === "loading") {
    return (
      <main className="page-shell">
        <div className="status-box">Memuat halaman pesanan...</div>
      </main>
    );
  }

  if (pageState === "error") {
    return (
      <main className="page-shell">
        <div className="status-box">Gagal memuat halaman. Silakan coba lagi.</div>
      </main>
    );
  }

  return (
    <>
      <main className="page-shell stack-md">
        <section className="card">
          <h2 className="section-title">Ringkasan Pesanan</h2>
          <div style={{ display: "flex", gap: 14 }}>
            {pageData.item?.image_url ? (
              <img
                src={pageData.item.image_url}
                alt={pageData.item?.name || "Produk"}
                style={{ width: 80, height: 80, objectFit: "cover", borderRadius: 8, border: "1px solid var(--outline-variant)" }}
              />
            ) : null}
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 600 }}>{pageData.item?.name}</div>
              <div className="muted">{pageData.item?.variant}</div>
              <div style={{ display: "flex", justifyContent: "space-between", marginTop: 8 }}>
                <span className="muted">Qty: {pageData.item?.qty || 1}</span>
                <strong>{rupiah.format(pageData.item?.price || 0)}</strong>
              </div>
            </div>
          </div>
        </section>

        <section className="card">
          <h2 className="section-title">Informasi Pengiriman</h2>
          <form onSubmit={onSubmit} noValidate>
            <div className="form-group">
              <label className="form-label" htmlFor="name">Nama Lengkap</label>
              <input id="name" name="name" className={`input ${errors.name ? "field-error" : ""}`} value={values.name} onChange={onChange} />
              <div className="error-text">{errors.name || ""}</div>
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="whatsapp">Nomor WhatsApp</label>
              <input id="whatsapp" name="whatsapp" className={`input ${errors.whatsapp ? "field-error" : ""}`} value={values.whatsapp} onChange={onChange} />
              <div className="error-text">{errors.whatsapp || errors.customer_whatsapp || ""}</div>
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="address">Alamat Lengkap</label>
              <textarea id="address" name="address" rows={3} className={`textarea ${errors.address ? "field-error" : ""}`} value={values.address} onChange={onChange} />
              <div className="error-text">{errors.address || ""}</div>
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="landmark">Patokan (Opsional)</label>
              <input id="landmark" name="landmark" className="input" value={values.landmark} onChange={onChange} />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="notes">Catatan (Opsional)</label>
              <input id="notes" name="notes" className="input" value={values.notes} onChange={onChange} />
            </div>

            <section style={{ marginBottom: 20 }}>
              <h2 className="section-title">Pilih Pengiriman</h2>
              {(pageData.shipping_methods || []).map((method) => (
                <label className="radio-card" key={method.id}>
                  <input
                    type="radio"
                    name="shipping_method_id"
                    value={method.id}
                    checked={String(values.shipping_method_id) === String(method.id)}
                    onChange={onChange}
                  />
                  <span className="radio-card-content">
                    <span>
                      <strong>{method.name}</strong>
                      <br />
                      <small className="muted">{method.description}</small>
                    </span>
                    <strong>{rupiah.format(method.price || 0)}</strong>
                  </span>
                </label>
              ))}
              <div className="error-text">{errors.shipping_method_id || ""}</div>
            </section>

            <section>
              <h2 className="section-title">Metode Pembayaran</h2>
              {(pageData.payment_methods || []).map((method) => (
                <label className="radio-card" key={method.id}>
                  <input
                    type="radio"
                    name="payment_method_id"
                    value={method.id}
                    checked={String(values.payment_method_id) === String(method.id)}
                    onChange={onChange}
                  />
                  <span className="radio-card-content">
                    <span>
                      <strong>{method.name}</strong>
                      <br />
                      <small className="muted">{method.description}</small>
                    </span>
                  </span>
                </label>
              ))}
              <div className="error-text">{errors.payment_method_id || ""}</div>
            </section>

            <div className="bottom-bar">
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 12 }}>
                <span className="muted">Total Pembayaran</span>
                <strong>{rupiah.format(total)}</strong>
              </div>
              <button type="submit" className="button-primary" disabled={submitting}>
                {submitting ? "Memproses..." : "Konfirmasi Pesanan"}
              </button>
              <div className="error-text" style={{ marginTop: 8 }}>{submitError}</div>
            </div>
          </form>
        </section>
      </main>
    </>
  );
}
