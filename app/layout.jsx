import "./globals.css";

export const metadata = {
  title: "Sai Siddhi Opticians",
  description:
    "Sai Siddhi Opticians storefront for Dahisar customers, with eye testing, contact lens clinic support, and eyewear shopping."
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
