import "./globals.css";

export const metadata = {
  title: "CheckoutLink",
  description: "CheckoutLink frontend demo",
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
