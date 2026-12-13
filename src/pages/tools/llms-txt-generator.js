import LlmsTxt from "@/components/sections-components/tools/Llms";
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
      "@type": "SoftwareApplication",
      "@id": "https://www.kritirai.com/tools/llms-txt-generator#software",
      name: "LLMs.txt Generator",
      url: "https://www.kritirai.com/tools/llms-txt-generator",
      applicationCategory: "DeveloperApplication",
      operatingSystem: "Any",
      offers: { "@type": "Offer", price: "0", priceCurrency: "INR" },
      author: { "@id": "https://www.kritirai.com/#organization" },
      inLanguage: "en-IN",
    },
    {
      "@type": "WebPage",
      "@id": "https://www.kritirai.com/tools/llms-txt-generator#webpage",
      url: "https://www.kritirai.com/tools/llms-txt-generator",
      name: "LLMs.txt Generator | Free AI & SEO Tool by Kriti Rai",
      isPartOf: { "@id": "https://www.kritirai.com/#website" },
      about: { "@id": "https://www.kritirai.com/#organization" },
      mainEntity: { "@id": "https://www.kritirai.com/tools/llms-txt-generator#software" },
      primaryImageOfPage: {
        "@type": "ImageObject",
        url: "https://www.kritirai.com/assets/images/llms-txt-generator.png",
      },
      datePublished: "2026-01-01",
      dateModified: "2026-12-13",
      description:
        "Generate structured llms.txt files for AI crawlers and LLM documentation indexation with a free developer tool by Kriti Rai.",
      breadcrumb: { "@id": "https://www.kritirai.com/tools/llms-txt-generator#breadcrumb" },
      inLanguage: "en-IN",
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://www.kritirai.com/tools/llms-txt-generator#breadcrumb",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.kritirai.com" },
        { "@type": "ListItem", position: 2, name: "Tools", item: "https://www.kritirai.com/tools" },
        { "@type": "ListItem", position: 3, name: "LLMs.txt Generator", item: "https://www.kritirai.com/tools/llms-txt-generator" },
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
        <title>LLMs.txt Generator | Free AI &amp; SEO Tool by Kriti Rai</title>
        <meta
          name="description"
          content="Generate structured llms.txt files for AI crawlers and LLM documentation indexation with a free developer tool by Kriti Rai."
        />
        <meta
          name="keywords"
          content="llms.txt generator, AI crawler file, LLM SEO tool, markdown index for AI, free developer tool, Kriti Rai"
        />
        <meta name="author" content="Kriti Rai" />
        <meta name="robots" content="index, follow, max-image-preview:large" />
        <link rel="canonical" href="https://www.kritirai.com/tools/llms-txt-generator" />
        <link rel="icon" href="/favicon.ico" />
        <link rel="alternate" hrefLang="x-default" href="https://www.kritirai.com/tools/llms-txt-generator" />
        <link rel="alternate" hrefLang="en-IN" href="https://www.kritirai.com/tools/llms-txt-generator" />
        <meta property="og:locale" content="en_IN" />
        <meta property="og:site_name" content="Kriti Rai" />
        <meta property="og:title" content="LLMs.txt Generator | Free AI & SEO Tool by Kriti Rai" />
        <meta
          property="og:description"
          content="Generate structured llms.txt files for AI crawlers and LLM documentation indexation with a free developer tool by Kriti Rai."
        />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://www.kritirai.com/tools/llms-txt-generator" />
        <meta property="og:image" content="https://www.kritirai.com/assets/images/llms-txt-generator.png" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:site" content="@dev_kritirai" />
        <meta name="twitter:creator" content="@dev_kritirai" />
        <meta name="twitter:title" content="LLMs.txt Generator | Free AI & SEO Tool by Kriti Rai" />
        <meta
          name="twitter:description"
          content="Generate structured llms.txt files for AI crawlers and LLM documentation indexation with a free developer tool by Kriti Rai."
        />
        <meta name="twitter:image" content="https://www.kritirai.com/assets/images/llms-txt-generator.png" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      </Head>

      <LlmsTxt />
    </>
  );
}