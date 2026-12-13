import Tools from "@/components/sections-components/tools/Tools";
import Head from "next/head";

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": "https://www.kritirai.com/#website",
      url: "https://www.kritirai.com",
      name: "Kriti Rai",
      publisher: { "@id": "https://www.kritirai.com/#organization" },
      inLanguage: "en-IN",
      potentialAction: {
        "@type": "SearchAction",
        target: "https://www.kritirai.com/search?q={search_term_string}",
        "query-input": "required name=search_term_string",
      },
    },
    {
      "@type": "Person",
      "@id": "https://www.kritirai.com/#organization",
      name: "Kriti Rai",
      url: "https://www.kritirai.com",
      image: "https://www.kritirai.com/assets/images/kriitrai.png",
      email: "mailto:kritirai.hyd@gmail.com",
      jobTitle: "Full Stack Developer",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Hyderabad",
        addressRegion: "Telangana",
        addressCountry: "IN",
      },
      sameAs: [
        "https://www.linkedin.com/in/dev-kritirai",
        "https://www.hackerrank.com/profile/kritirai_hyd",
        "https://www.facebook.com/dev.kriti",
      ],
    },
    {
      "@type": "CollectionPage",
      "@id": "https://www.kritirai.com/tools#webpage",
      url: "https://www.kritirai.com/tools",
      name: "Free Online Tools | Full Stack Developer Kriti Rai",
      isPartOf: { "@id": "https://www.kritirai.com/#website" },
      about: { "@id": "https://www.kritirai.com/#organization" },
      mainEntity: { "@id": "https://www.kritirai.com/tools#itemlist" },
      primaryImageOfPage: {
        "@type": "ImageObject",
        url: "https://www.kritirai.com/assets/images/kriitrai.png",
      },
      datePublished: "2026-01-01",
      dateModified: "2026-12-13",
      description:
        "Use free online developer, SEO, design, and productivity tools including color picker, meta tag generator, JSON viewer, and QR code generator by Kriti Rai.",
      breadcrumb: { "@id": "https://www.kritirai.com/tools#breadcrumb" },
      inLanguage: "en-IN",
    },
    {
      "@type": "ItemList",
      "@id": "https://www.kritirai.com/tools#itemlist",
      name: "Free Online Tools",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Color Picker", url: "https://www.kritirai.com/tools/online-color-picker" },
        { "@type": "ListItem", position: 2, name: "Google Input", url: "https://www.kritirai.com/tools/google-input-tools" },
        { "@type": "ListItem", position: 3, name: "Meta Tag Generator", url: "https://www.kritirai.com/tools/meta-tag-generator" },
        { "@type": "ListItem", position: 4, name: "JSON Viewer", url: "https://www.kritirai.com/tools/online-json-viewer" },
        { "@type": "ListItem", position: 5, name: "QR Code Generator", url: "https://www.kritirai.com/tools/free-qr-code-generator" },
        { "@type": "ListItem", position: 6, name: "YouTube Tag Generator", url: "https://www.kritirai.com/tools/youtube-tag-generator" },
      ],
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://www.kritirai.com/tools#breadcrumb",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.kritirai.com" },
        { "@type": "ListItem", position: 2, name: "Tools", item: "https://www.kritirai.com/tools" },
      ],
    },
  ],
};

export default function Page() {
  return (
    <>
      <Head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>Free Online Tools | Full Stack Developer Kriti Rai</title>
        <meta
          name="description"
          content="Use free online developer, SEO, design, and productivity tools including color picker, meta tag generator, JSON viewer, and QR code generator by Kriti Rai."
        />
        <meta
          name="keywords"
          content="free online tools, SEO meta tag generator, online JSON viewer, color picker tool, QR code generator, YouTube tag generator, Kriti Rai tools"
        />
        <meta name="author" content="Kriti Rai" />
        <meta name="robots" content="index, follow, max-image-preview:large" />
        <link rel="canonical" href="https://www.kritirai.com/tools" />
        <link rel="icon" href="/favicon.ico" />
        <link rel="alternate" hrefLang="x-default" href="https://www.kritirai.com/tools" />
        <link rel="alternate" hrefLang="en-IN" href="https://www.kritirai.com/tools" />
        <meta property="og:locale" content="en_IN" />
        <meta property="og:site_name" content="Kriti Rai" />
        <meta property="og:title" content="Free Online Tools | Full Stack Developer Kriti Rai" />
        <meta
          property="og:description"
          content="Use free online developer, SEO, design, and productivity tools including color picker, meta tag generator, JSON viewer, and QR code generator by Kriti Rai."
        />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://www.kritirai.com/tools" />
        <meta property="og:image" content="https://www.kritirai.com/assets/images/kriitrai.png" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:site" content="@dev_kritirai" />
        <meta name="twitter:creator" content="@dev_kritirai" />
        <meta name="twitter:title" content="Free Online Tools | Full Stack Developer Kriti Rai" />
        <meta
          name="twitter:description"
          content="Use free online developer, SEO, design, and productivity tools including color picker, meta tag generator, JSON viewer, and QR code generator by Kriti Rai."
        />
        <meta name="twitter:image" content="https://www.kritirai.com/assets/images/kriitrai.png" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      </Head>

      <Tools />
    </>
  );
}