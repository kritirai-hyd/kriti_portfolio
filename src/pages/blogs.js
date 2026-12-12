
import Blogs from "@/components/sections-components/blog/Blog";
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
      "@type": "Blog",
      "@id": "https://www.kritirai.com/blog#blog",
      url: "https://www.kritirai.com/blog",
      name: "Blog | Full Stack Developer Kriti Rai",
      isPartOf: { "@id": "https://www.kritirai.com/#website" },
      publisher: { "@id": "https://www.kritirai.com/#organization" },
      author: { "@id": "https://www.kritirai.com/#organization" },
      inLanguage: "en-IN",
    },
    {
      "@type": "CollectionPage",
      "@id": "https://www.kritirai.com/blog#webpage",
      url: "https://www.kritirai.com/blog",
      name: "Blog | Full Stack Developer Kriti Rai",
      isPartOf: { "@id": "https://www.kritirai.com/#website" },
      about: { "@id": "https://www.kritirai.com/#organization" },
      mainEntity: { "@id": "https://www.kritirai.com/blog#blog" },
      primaryImageOfPage: {
        "@type": "ImageObject",
        url: "https://www.kritirai.com/assets/images/kriitrai.png",
      },
      datePublished: "2026-01-01",
      dateModified: "2026-12-12",
      description:
        "Read articles, tutorials, and engineering notes on full stack web development, MERN stack, Next.js, and modern software practices by Kriti Rai.",
      breadcrumb: { "@id": "https://www.kritirai.com/blog#breadcrumb" },
      inLanguage: "en-IN",
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://www.kritirai.com/blog#breadcrumb",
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
          name: "Blog",
          item: "https://www.kritirai.com/blog",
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
        <title>Blog | Full Stack Developer Kriti Rai</title>
        <meta
          name="description"
          content="Read articles, tutorials, and engineering notes on full stack web development, MERN stack, Next.js, and modern software practices by Kriti Rai."
        />
        <meta
          name="keywords"
          content="Kriti Rai blog, Full stack developer blog, MERN stack articles, Next.js tutorials, Web development notes India"
        />
        <meta name="author" content="Kriti Rai" />
        <meta name="robots" content="index, follow, max-image-preview:large" />
        <link rel="canonical" href="https://www.kritirai.com/blog" />
        <link rel="icon" href="/favicon.ico" />
        <link rel="alternate" hrefLang="x-default" href="https://www.kritirai.com/blog" />
        <link rel="alternate" hrefLang="en-IN" href="https://www.kritirai.com/blog" />
        <meta property="og:locale" content="en_IN" />
        <meta property="og:site_name" content="Kriti Rai" />
        <meta property="og:title" content="Blog | Full Stack Developer Kriti Rai" />
        <meta
          property="og:description"
          content="Read articles, tutorials, and engineering notes on full stack web development, MERN stack, and Next.js by Kriti Rai."
        />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://www.kritirai.com/blog" />
        <meta property="og:image" content="https://www.kritirai.com/assets/images/kriitrai.png" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:site" content="@dev_kritirai" />
        <meta name="twitter:creator" content="@dev_kritirai" />
        <meta name="twitter:title" content="Blog | Full Stack Developer Kriti Rai" />
        <meta
          name="twitter:description"
          content="Read articles, tutorials, and engineering notes on full stack web development, MERN stack, and Next.js by Kriti Rai."
        />
        <meta name="twitter:image" content="https://www.kritirai.com/assets/images/kriitrai.png" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      </Head>

      <Blogs />
    </>
  );
}