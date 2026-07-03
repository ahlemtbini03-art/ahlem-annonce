import { Itim, Montserrat_Alternates, Roboto } from "next/font/google";
import "./globals.css";
import Header from "../components/Header";
import NavBar from "../components/NavBar";
import Footer from "../components/Footer";
const itim = Itim({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-itim",
});

const montserrat = Montserrat_Alternates({
  weight: ["400", "600", "700"],
  subsets: ["latin"],
  variable: "--font-montserrat",
});

const roboto = Roboto({
  weight: ["400", "500"],
  subsets: ["latin"],
  variable: "--font-body",
});

export const metadata = {
  title: "Site d'annonces BALLOUCHI",
  description:
    "Trouver les meilleures annonces en Tunisie. Vendez, achetez et publier votre annonce près de chez vous.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body
        className={`${itim.variable} ${montserrat.variable} ${roboto.variable} font-body antialiased`}
      >
        <NavBar />
        <Header />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}