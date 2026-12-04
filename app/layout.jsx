import './globals.css';

const title = 'HEVEX — Guided Rubber Tapping Knife';
const description =
  'HEVEX is a roller-and-ball guided knife for natural rubber tapping, with a beveled working edge and a contoured wooden grip.';
const socialImage = '/assets/hevex/hero-desktop.webp';
const product = {
  '@context': 'https://schema.org',
  '@type': 'Product',
  name: 'HEVEX Guided Rubber Tapping Knife',
  image: socialImage,
  description,
  brand: { '@type': 'Brand', name: 'HEVEX' },
};
export const metadata = {
  title,
  description,
  openGraph: { title, description, type: 'website' },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
  },
  icons: { icon: { url: '/assets/hevex/icon.svg', type: 'image/svg+xml' } },
};
export default function RootLayout({ children }) {
  return (
    <html lang="en-US" className="w-mod-js">
      <head>
        <meta property="og:image" content={socialImage} />
        <meta name="twitter:image" content={socialImage} />
      </head>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(product) }}
        />
        {children}
      </body>
    </html>
  );
}
