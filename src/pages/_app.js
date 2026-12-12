import Footer from "@/components/global-components/footer/Footer";
import Navbar from "@/components/global-components/navbar/Navbar";
import "@/styles/globals.css";

export default function App({ Component, pageProps }) {
  return (
<>
<Navbar />
<Component {...pageProps} />
<Footer />
</>
  )
}
