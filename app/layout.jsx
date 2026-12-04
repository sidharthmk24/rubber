import './globals.css';

const title = 'Snapa — A New Standard for Instant Photography';
const description =
  'Snapa is a new-generation instant camera with a 4-lens optical system, sonar autofocus, and large-format prints — full control from your phone.';
const socialImage = '/assets/images/6a7487daad74a9c3cfd35273_Opengraph.jpg';
const product = {
  '@context': 'https://schema.org',
  '@type': 'Product',
  name: 'Snapa Instant Camera',
  image: socialImage,
  description,
  brand: { '@type': 'Brand', name: 'Snapa' },
  offers: {
    '@type': 'Offer',
    url: 'https://snapa.uprock.pro/',
    priceCurrency: 'USD',
    price: '250',
    availability: 'https://schema.org/InStock',
  },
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
  icons: {
    icon: [
      {
        url: '/assets/images/6a748816883b99561d62f43d_Favicon_light.png',
        type: 'image/png',
        sizes: '32x32',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/assets/images/6a7488291f040356ebae5c10_Favicon_dark.png',
        type: 'image/png',
        sizes: '32x32',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/assets/images/6a74881631d22c447d988806_Favicon_light.png',
        type: 'image/png',
        sizes: '48x48',
      },
      {
        url: '/assets/images/6a748830f402f336d55063de_Webclip.png',
        type: 'image/png',
        sizes: '192x192',
      },
      {
        url: '/assets/images/6a7488303928dbb410a27c8d_Webclip.png',
        type: 'image/png',
        sizes: '512x512',
      },
    ],
    apple: [
      {
        url: '/assets/images/6a7488301f040356ebae5cea_Webclip.png',
        sizes: '180x180',
      },
    ],
  },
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
