import "./globals.css";

export const metadata = {
  title: "Chrono Luxe — Time, Refined",
  description: "Discover considered timepieces for every moment. Explore modern classics at Chrono Luxe.",
  keywords: ["watches", "luxury watches", "minimal watches", "Chrono Luxe"],
  openGraph: {
    title: "Chrono Luxe — Time, Refined",
    description: "A considered collection of modern timepieces.",
    type: "website"
  }
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
