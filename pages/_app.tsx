import '@/styles/globals.css'
import type { AppProps } from 'next/app'
import Head from 'next/head'

export default function App({ Component, pageProps }: AppProps) {
  return (
    <>
      <Head>
        <title>SecurePays - Better Payment Experience</title>
        <meta name="description" content="Secure Pay is a state-of-the-art B2B Digital Platform with 99% success ratio on transactions. Join thousands of business owners who trust us." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#2563eb" />
        <link rel="icon" href="/favicon.ico" />
        
        {/* Open Graph / Facebook */}
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://www.securepays.in/" />
        <meta property="og:title" content="SecurePays - Better Payment Experience" />
        <meta property="og:description" content="Secure Pay is a state-of-the-art B2B Digital Platform with 99% success ratio on transactions." />
        <meta property="og:image" content="/og-image.jpg" />

        {/* Twitter */}
        <meta property="twitter:card" content="summary_large_image" />
        <meta property="twitter:url" content="https://www.securepays.in/" />
        <meta property="twitter:title" content="SecurePays - Better Payment Experience" />
        <meta property="twitter:description" content="Secure Pay is a state-of-the-art B2B Digital Platform with 99% success ratio on transactions." />
        <meta property="twitter:image" content="/og-image.jpg" />
      </Head>
      <Component {...pageProps} />
    </>
  )
}