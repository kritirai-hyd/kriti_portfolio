import { ReactLenis } from "lenis/react";
import "lenis/dist/lenis.css";

import Footer from "@/components/global-components/footer/Footer";
import Navbar from "@/components/global-components/navbar/Navbar";
import "@/styles/globals.css";

export default function App({ Component, pageProps }) {
  return (
    <ReactLenis root options={{ lerp: 0.1, duration: 1.2 }}>
      <Navbar />
      <Component {...pageProps} />
      <Footer />
    </ReactLenis>
  );
}