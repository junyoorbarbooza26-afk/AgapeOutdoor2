import "./globals.css";
import Header from "../components/Header";

export const metadata = {
  title: "Agape Marketplace",
  description: "Marketplace estilo Shopee/Amazon"
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-br">
      <body>
        <Header />
        {children}
      </body>
    </html>
  );
}
