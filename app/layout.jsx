export const metadata = {
  metadataBase: new URL("https://agentic-e87c8f52.vercel.app"),
  title: "Liver Cleanse & Detox | Vitalit? naturelle",
  description:
    "Offrez ? votre foie un nettoyage naturel: chardon-marie, pissenlit, curcuma. Retrouvez ?nergie et l?g?ret?.",
  openGraph: {
    title: "Liver Cleanse & Detox",
    description:
      "Nettoyage naturel du foie avec chardon-marie, pissenlit et curcuma.",
    url: "https://agentic-e87c8f52.vercel.app",
    siteName: "Liver Cleanse & Detox",
    images: [
      { url: "/og.jpg", width: 1200, height: 630, alt: "Liver Cleanse & Detox" }
    ],
    locale: "fr_FR",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "Liver Cleanse & Detox",
    description:
      "Nettoyage naturel du foie avec chardon-marie, pissenlit et curcuma.",
    images: ["/og.jpg"],
    creator: "@yourbrand"
  }
};

import "./globals.css";

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body>
        <header className="site-header">
          <div className="container header-inner">
            <div className="brand">Liver Cleanse & Detox</div>
            <nav className="nav">
              <a href="#benefices">B?n?fices</a>
              <a href="#ingredients">Ingr?dients</a>
              <a href="#faq">FAQ</a>
              <a href="#acheter" className="btn btn-primary">Commander</a>
            </nav>
          </div>
        </header>
        {children}
        <footer className="site-footer">
          <div className="container">
            <p>? {new Date().getFullYear()} Liver Cleanse & Detox. Tous droits r?serv?s.</p>
            <p className="disclaimer">
              Ce produit n?est pas destin? ? diagnostiquer, traiter, gu?rir ou pr?venir une maladie. Consultez un professionnel de sant? en cas de doute.
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
