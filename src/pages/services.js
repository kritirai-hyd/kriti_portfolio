import Head from "next/head";
import Services from "@/components/global-components/services/Services";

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
      "@type": "WebPage",
      "@id": "https://www.kritirai.com/services#webpage",
      url: "https://www.kritirai.com/services",
      name: "Services | Full Stack Developer Kriti Rai",
      isPartOf: { "@id": "https://www.kritirai.com/#website" },
      about: { "@id": "https://www.kritirai.com/#organization" },
      primaryImageOfPage: {
        "@type": "ImageObject",
        url: "https://www.kritirai.com/assets/images/kriitrai.png",
      },
      datePublished: "2026-01-01",
      dateModified: "2026-12-11",
      description:
        "Explore full stack web development, MERN stack applications, responsive UI redesigns, backend APIs, and technical SEO services by Kriti Rai.",
      breadcrumb: { "@id": "https://www.kritirai.com/services#breadcrumb" },
      inLanguage: "en-IN",
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://www.kritirai.com/services#breadcrumb",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://www.kritirai.com",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Services",
          item: "https://www.kritirai.com/services",
        },
      ],
    },
    {
      "@type": "Service",
      "@id": "https://www.kritirai.com/services#service",
      name: "Full Stack Web Development & SEO Services",
      provider: { "@id": "https://www.kritirai.com/#organization" },
      areaServed: { "@type": "Country", name: "India" },
      serviceType: [
        "Full Stack Web Development",
        "MERN Stack Development",
        "Responsive Website Redesign",
        "Technical SEO Optimization",
      ],
      description:
        "End-to-end web development services including MERN stack apps, responsive frontend interfaces, backend systems, and search-friendly architecture.",
    },
  ],
};

export default function Page() {
  return (
    <>
      <Head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>Services | Full Stack Developer Kriti Rai</title>
        <meta
          name="description"
          content="Explore full stack web development, MERN stack applications, responsive UI redesigns, backend APIs, and technical SEO services by Kriti Rai."
        />
        <meta
          name="keywords"
          content="Web development services, Kriti Rai services, Full stack developer India, MERN stack development, Website redesign, SEO optimization"
        />
        <meta name="author" content="Kriti Rai" />
        <meta name="robots" content="index, follow, max-image-preview:large" />
        <link rel="canonical" href="https://www.kritirai.com/services" />
        <link rel="icon" href="/favicon.ico" />
        <link rel="alternate" hrefLang="x-default" href="https://www.kritirai.com/services" />
        <link rel="alternate" hrefLang="en-IN" href="https://www.kritirai.com/services" />
        <meta property="og:locale" content="en_IN" />
        <meta property="og:site_name" content="Kriti Rai" />
        <meta property="og:title" content="Services | Full Stack Developer Kriti Rai" />
        <meta
          property="og:description"
          content="Full stack web development, MERN stack apps, responsive redesigns, and SEO-ready websites by Kriti Rai."
        />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://www.kritirai.com/services" />
        <meta property="og:image" content="https://www.kritirai.com/assets/images/kriitrai.png" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:site" content="@dev_kritirai" />
        <meta name="twitter:creator" content="@dev_kritirai" />
        <meta name="twitter:title" content="Services | Full Stack Developer Kriti Rai" />
        <meta
          name="twitter:description"
          content="Full stack web development, MERN stack apps, responsive redesigns, and SEO-ready websites by Kriti Rai."
        />
        <meta name="twitter:image" content="https://www.kritirai.com/assets/images/kriitrai.png" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      </Head>

        <Services />

    </>
  );
}