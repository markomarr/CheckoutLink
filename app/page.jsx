import Link from "next/link";

export default function HomePage() {
  return (
    <main className="page-shell">
      <section className="status-box">
        <h1 style={{ marginTop: 0 }}>CheckoutLink Demo</h1>
        <p className="muted">Gunakan slug contoh untuk melihat alur checkout.</p>
        <Link href="/order/demo-hoodie" className="button-primary" style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", textDecoration: "none", maxWidth: 320 }}>
          Buka Halaman Pesanan
        </Link>
      </section>
    </main>
  );
}
