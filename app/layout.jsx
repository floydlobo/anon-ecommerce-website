import "./globals.css";

export const metadata = {
  title: "Sai Siddhi Opticians",
  description:
    "Production-ready Sai Siddhi Opticians storefront foundation built with Next.js for Borivali customers."
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
