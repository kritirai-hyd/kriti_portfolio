import Head from "next/head";
import Contact from "@/components/global-components/contact/Contact";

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
      "@type": "ContactPage",
      "@id": "https://www.kritirai.com/contact#webpage",
      url: "https://www.kritirai.com/contact",
      name: "Contact | Full Stack Developer Kriti Rai",
      isPartOf: { "@id": "https://www.kritirai.com/#website" },
      about: { "@id": "https://www.kritirai.com/#organization" },
      primaryImageOfPage: {
        "@type": "ImageObject",
        url: "https://www.kritirai.com/assets/images/kriitrai.png",
      },
      datePublished: "2026-01-01",
      dateModified: "2026-12-11",
      description:
        "Get in touch with Kriti Rai, Full Stack Developer in Hyderabad, India, for web development projects, MERN stack apps, redesigns, and freelance inquiries.",
      breadcrumb: { "@id": "https://www.kritirai.com/contact#breadcrumb" },
      inLanguage: "en-IN",
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://www.kritirai.com/contact#breadcrumb",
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
          name: "Contact",
          item: "https://www.kritirai.com/contact",
        },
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
        <title>Contact | Full Stack Developer Kriti Rai</title>
        <meta
          name="description"
          content="Get in touch with Kriti Rai, Full Stack Developer in Hyderabad, India, for web development projects, MERN stack apps, redesigns, and freelance inquiries."
        />
        <meta
          name="keywords"
          content="Contact Kriti Rai, Hire Full Stack Developer India, MERN stack developer Hyderabad, Freelance web developer contact"
        />
        <meta name="author" content="Kriti Rai" />
        <meta name="robots" content="index, follow, max-image-preview:large" />
        <link rel="canonical" href="https://www.kritirai.com/contact" />
        <link rel="icon" href="/favicon.ico" />
        <link rel="alternate" hrefLang="x-default" href="https://www.kritirai.com/contact" />
        <link rel="alternate" hrefLang="en-IN" href="https://www.kritirai.com/contact" />
        <meta property="og:locale" content="en_IN" />
        <meta property="og:site_name" content="Kriti Rai" />
        <meta property="og:title" content="Contact | Full Stack Developer Kriti Rai" />
        <meta
          property="og:description"
          content="Reach out to Kriti Rai for full stack web development, MERN stack applications, and website redesign inquiries."
        />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://www.kritirai.com/contact" />
        <meta property="og:image" content="https://www.kritirai.com/assets/images/kriitrai.png" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:site" content="@dev_kritirai" />
        <meta name="twitter:creator" content="@dev_kritirai" />
        <meta name="twitter:title" content="Contact | Full Stack Developer Kriti Rai" />
        <meta
          name="twitter:description"
          content="Reach out to Kriti Rai for full stack web development, MERN stack applications, and website redesign inquiries."
        />
        <meta name="twitter:image" content="https://www.kritirai.com/assets/images/kriitrai.png" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      </Head>

        <Contact />

    </>
  );
}