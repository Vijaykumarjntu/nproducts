import type { Metadata } from 'next';
import Header from './components/Header';
import Footer from './components/Footer';
import './styles/globals.css';
import './styles/responsive.css';

export const metadata: Metadata = {
  title: 'Mett & Muse | Handcrafted Luxury Products & Artisanal Collections',
  description: 'Discover exquisite handcrafted products from skilled artisans. Mett & Muse offers premium customizable items with ethical sourcing and sustainable practices.',
  keywords: 'handcrafted, artisan, luxury products, sustainable, customizable, mett muse',
  openGraph: {
    title: 'Mett & Muse | Artisanal Luxury',
    description: 'Premium handcrafted products from skilled artisans',
    type: 'website',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              "name": "Mett & Muse",
              "url": "https://mettamuse.com",
              "description": "Artisanal luxury products marketplace",
              "potentialAction": {
                "@type": "SearchAction",
                "target": "https://mettamuse.com/search?q={search_term_string}",
                "query-input": "required name=search_term_string"
              }
            })
          }}
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body>
        <Header />
        <main className="container">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}