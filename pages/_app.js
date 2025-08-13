import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";

import "@/styles/globals.css";
import Head from "next/head";

import { ThemeProvider } from "next-themes";
import Bubble from "@/components/Bubble";

export default function App({ Component, pageProps }) {
  return (
    <ThemeProvider attribute="class">
      <Head>
        <title>Covenant Technologies</title>
        <link rel="icon" href="/favicon.ico" />
        <link
          rel="apple-touch-icon"
          sizes="180x180"
          href="/apple-touch-icon.png"
        />
        <link
          rel="icon"
          type="image/png"
          sizes="32x32"
          href="/favicon-32x32.png"
        />
        <link
          rel="icon"
          type="image/png"
          sizes="16x16"
          href="/favicon-16x16.png"
        />
        <link rel="manifest" href="/site.webmanifest" />
      </Head>
      <Navbar />
      <Component {...pageProps} />
      <Bubble />

      <Footer />
    </ThemeProvider>
  );
}
