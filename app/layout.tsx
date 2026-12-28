import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Inter, Syne } from "next/font/google";
import { Header } from "./components/Header";
import "./globals.css";

const syne = Syne({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-syne",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Landon Reis · Defense · High School Hockey Recruiting Profile",
  description:
      "Landon Reis, 2009-born defense. Current-season statistics, full-game footage, highlight reels, and recruiting contact for high school hockey coaches and scouts.",
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }],
  },
  openGraph: {
    type: "website",
    title: "Landon Reis · Defense · High School Hockey Recruiting Profile",
    description: "Statistics, highlights, and recruiting contact for junior hockey scouts.",
  },
  twitter: {
    card: "summary",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Landon Reis",
  jobTitle: "Hockey Player",
  birthDate: "2009",
  description: "Defense, high school hockey recruiting profile",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
      <html lang="en" className={`${syne.variable} ${inter.variable}`}>
      <body>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header />
      {children}
      <footer className="site-footer">
        <div className="container footer-row">
          <p className="footer-name">Landon Reis</p>
          <nav aria-label="Footer">
            <ul>
              <li>
                <a href="#stats">Statistics</a>
              </li>
              <li>
                <a href="#highlights">Highlights</a>
              </li>
              <li>
                <a href="#contact">Contact</a>
              </li>
            </ul>
          </nav>
          <p className="footer-small">
            Landon Reis, 2009-born defense. Current-season statistics, full-game footage, highlight reels, and recruiting contact for high school hockey coaches and scouts.
          </p>
        </div>
      </footer>
      <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      </body>
      </html>
  );
}
