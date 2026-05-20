import Link from "next/link";

function buildWhatsAppLink(number, message) {
  const digits = (number || "").replace(/\D/g, "");
  if (!digits) return "#";
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export default async function SuccessPage({ searchParams }) {
  const params = await searchParams;
  const orderCode = params?.order_code || "-";
  const adminWa = params?.wa || "";
  const waLink = buildWhatsAppLink(adminWa, `Halo Admin, saya ingin konfirmasi pesanan ${orderCode}.`);

  return (
    <main className="page-shell">
      <section className="status-box">
        <h1 style={{ margin: "0 0 8px" }}>Pesanan Diterima!</h1>
        <p className="muted" style={{ marginTop: 0 }}>
          ID Pesanan: <strong>{orderCode}</strong>
        </p>
        <p>Silakan lakukan pembayaran sesuai instruksi yang dikirimkan ke WhatsApp Anda.</p>
        <a
          href={waLink}
          target="_blank"
          rel="noreferrer"
          className="button-primary"
          style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", textDecoration: "none", maxWidth: 320 }}
        >
          Chat Admin via WhatsApp
        </a>
        <div style={{ marginTop: 16 }}>
          <Link href="/order/demo-hoodie" className="muted">
            Kembali ke Halaman Pesanan
          </Link>
        </div>
      </section>
    </main>
  );
}
