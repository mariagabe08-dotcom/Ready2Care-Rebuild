import "./globals.css";

export const metadata = {
  title: "Ready2Care | CNA & HCA Study Resources",
  description:
    "Study resources, practice tools, skills review, and career support for CNA and HCA students.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
