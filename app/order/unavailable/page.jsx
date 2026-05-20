import Link from "next/link";

export default function UnavailablePage() {
  return (
    <main className="page-shell">
      <section className="status-box">
        <h1 style={{ margin: "0 0 8px" }}>Halaman Tidak Tersedia</h1>
        <p className="muted">
          Link pesanan tidak valid atau sudah tidak aktif. Silakan hubungi admin toko.
        </p>
        <Link href="/order/demo-hoodie" className="muted">
          Buka contoh halaman pesanan
        </Link>
      </section>
    </main>
  );
}
