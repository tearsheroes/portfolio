import './globals.css'

export const metadata = {
  metadataBase: new URL('https://portfolio-zeta-dun-48.vercel.app'),
  title: {
    default: 'Thắng - Creative Designer & Video Editor | AI Portfolio',
    template: '%s | Thắng Portfolio'
  },
  description: 'Portfolio của Thắng - Creative Designer, Video Editor & AI Specialist tại Gzone JSC. Hơn 5 năm kinh nghiệm trong lĩnh vực thiết kế đồ họa, video editing và AI.',
  keywords: ['portfolio', 'designer', 'video editor', 'AI', 'graphic design', 'Gzone', 'Thắng', 'creative designer', 'Vietnam'],
  authors: [{ name: 'Thắng' }],
  creator: 'Thắng',
  publisher: 'Gzone JSC',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'vi_VN',
    url: 'https://portfolio-zeta-dun-48.vercel.app',
    siteName: 'Thắng Portfolio',
    title: 'Thắng - Creative Designer & Video Editor | AI Portfolio',
    description: 'Portfolio của Thắng - Creative Designer, Video Editor & AI Specialist tại Gzone JSC.',
    images: [
      {
        url: '/images/logo-color.png',
        width: 1200,
        height: 630,
        alt: 'Thắng Portfolio'
      }
    ]
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Thắng - Creative Designer & Video Editor | AI Portfolio',
    description: 'Portfolio của Thắng - Creative Designer, Video Editor & AI Specialist tại Gzone JSC.',
    images: ['/images/logo-color.png'],
    creator: '@tearhero'
  },
  verification: {
    google: 'google-site-verification-code',
  }
}

export default function RootLayout({ children }) {
  return (
    <html lang="vi" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/images/logo-color.png" sizes="any" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              // Preload critical images
              (function() {
                const criticalImages = [
                  '/images/logo-color.png',
                  '/images/avatar.jpg'
                ];
                criticalImages.forEach(function(src) {
                  var img = new Image();
                  img.src = src;
                });
              })();
            `
          }}
        />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  )
}
