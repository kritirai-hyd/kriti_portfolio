import Head from "next/head";
import Hero from "@/components/global-components/hero/Hero";
import Technology from "@/components/global-components/technology/Technology";
import Counter from "@/components/global-components/counter/Counter";
import Services from "@/components/global-components/services/Services";
import Project from "@/components/global-components/project/Project";
import Education from "@/components/global-components/education/Education";
import Contact from "@/components/global-components/contact/Contact";
import Certificate from "@/components/global-components/certificate/Certificate";
import Bg from "@/components/global-components/hero/Bg";
import Faq from "@/components/global-components/faq/Faq";
const schema = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "WebSite", "@id": "https://www.kritirai.com/#website", url: "https://www.kritirai.com", name: "Kriti Rai", publisher: { "@id": "https://www.kritirai.com/#organization" }, inLanguage: "en-IN", potentialAction: { "@type": "SearchAction", target: "https://www.kritirai.com/search?q={search_term_string}", "query-input": "required name=search_term_string" } },
    { "@type": "Person", "@id": "https://www.kritirai.com/#organization", name: "Kriti Rai", url: "https://www.kritirai.com", image: "https://www.kritirai.com/assets/images/kriitrai.png", email: "mailto:kritirai.hyd@gmail.com", jobTitle: "Full Stack Developer", address: { "@type": "PostalAddress", addressLocality: "Hyderabad", addressRegion: "Telangana", addressCountry: "IN" }, sameAs: ["https://www.linkedin.com/in/dev-kritirai", "https://www.hackerrank.com/profile/kritirai_hyd", "https://www.facebook.com/dev.kriti"] },
    { "@type": "WebPage", "@id": "https://www.kritirai.com/#webpage", url: "https://www.kritirai.com", name: "Full Stack Developer in India | Kriti Rai", isPartOf: { "@id": "https://www.kritirai.com/#website" }, about: { "@id": "https://www.kritirai.com/#organization" }, primaryImageOfPage: { "@type": "ImageObject", url: "https://www.kritirai.com/assets/images/kriitrai.png" }, datePublished: "2026-01-01", dateModified: "2026-12-11", description: "Kriti Rai is a Full Stack Developer specializing in MERN stack, SEO-optimized web apps, responsive design, and scalable backend systems.", breadcrumb: { "@id": "https://www.kritirai.com/#breadcrumb" }, inLanguage: "en-IN" },
    { "@type": "BreadcrumbList", "@id": "https://www.kritirai.com/#breadcrumb", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: "https://www.kritirai.com" }] },
    { "@type": "FAQPage", "@id": "https://www.kritirai.com/#faq", mainEntity: [
      { "@type": "Question", name: "How long does it take to build a website?", acceptedAnswer: { "@type": "Answer", text: "A standard landing or portfolio site usually takes 1 to 2 weeks, while multi-page or custom web apps typically take 3 to 6 weeks depending on scope and content readiness." } },
      { "@type": "Question", name: "Will my website work on mobile devices?", acceptedAnswer: { "@type": "Answer", text: "Yes. Every site is built with responsive layouts so it adapts smoothly across phones, tablets, and desktop screens." } },
      { "@type": "Question", name: "Do you provide SEO optimization?", acceptedAnswer: { "@type": "Answer", text: "Yes. I set up clean semantic HTML, proper headings, meta tags, fast load times, and mobile-friendly structure to support search visibility." } },
      { "@type": "Question", name: "Can you redesign my existing website?", acceptedAnswer: { "@type": "Answer", text: "Yes. I can refresh your current design, improve layout and responsiveness, and modernize the frontend while keeping your core branding and content." } },
    ] },
  ],
};
export default function Home() {
  return (
    <>
      <Head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>Full Stack Developer in India | Kriti Rai</title>
        <meta name="description" content="Kriti Rai is a Full Stack Developer specializing in MERN stack, SEO-optimized web apps, responsive design, and scalable backend systems." />
        <meta name="keywords" content="Kriti Rai, Full Stack Developer India, MERN stack, Web developer portfolio, SEO optimized website, Next.js, Node.js" />
        <meta name="author" content="Kriti Rai" />
        <meta name="robots" content="index, follow, max-image-preview:large" />
        <link rel="canonical" href="https://www.kritirai.com" />
        <link rel="icon" href="/favicon.ico" />
        <link rel="alternate" hrefLang="x-default" href="https://www.kritirai.com" />
        <link rel="alternate" hrefLang="en-IN" href="https://www.kritirai.com" />
        <meta property="og:locale" content="en_IN" />
        <meta property="og:site_name" content="Kriti Rai" />
        <meta property="og:title" content="Full Stack Developer in India | Kriti Rai" />
        <meta property="og:description" content="Explore Kriti Rai's portfolio showcasing MERN stack projects, responsive web apps, and scalable backend systems." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://www.kritirai.com" />
        <meta property="og:image" content="https://www.kritirai.com/assets/images/kriitrai.png" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:site" content="@dev_kritirai" />
        <meta name="twitter:creator" content="@dev_kritirai" />
        <meta name="twitter:title" content="Full Stack Developer in India | Kriti Rai" />
        <meta name="twitter:description" content="See Kriti Rai's MERN stack portfolio with performance-optimized projects and mobile-ready designs. Available for hire in India." />
        <meta name="twitter:image" content="https://www.kritirai.com/assets/images/kriitrai.png" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      </Head>
      <main>
        <Hero />
        <Counter />
        <Services />
        <Project />
        <Technology />
        <Education />
        <Certificate />
        <Faq />
        <Contact />
      </main>
      <Bg />
    </>
  );
}