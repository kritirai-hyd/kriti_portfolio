import Color from "@/components/sections-components/tools/Color";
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
      "@id": "https://www.kritirai.com/tools/online-color-picker#software",
      name: "Online Color Picker",
      url: "https://www.kritirai.com/tools/online-color-picker",
      applicationCategory: "DesignApplication",
      operatingSystem: "Any",
      offers: { "@type": "Offer", price: "0", priceCurrency: "INR" },
      author: { "@id": "https://www.kritirai.com/#organization" },
      inLanguage: "en-IN",
    },
    {
      "@type": "WebPage",
      "@id": "https://www.kritirai.com/tools/online-color-picker#webpage",
      url: "https://www.kritirai.com/tools/online-color-picker",
      name: "Online Color Picker | Free Design Tool by Kriti Rai",
      isPartOf: { "@id": "https://www.kritirai.com/#website" },
      about: { "@id": "https://www.kritirai.com/#organization" },
      mainEntity: { "@id": "https://www.kritirai.com/tools/online-color-picker#software" },
      primaryImageOfPage: {
        "@type": "ImageObject",
        url: "https://www.kritirai.com/assets/images/color-picker.png",
      },
      datePublished: "2026-01-01",
      dateModified: "2026-12-13",
      description:
        "Pick, convert, and copy HEX, RGB, and HSL color codes online with a free color picker tool for designers and developers by Kriti Rai.",
      breadcrumb: { "@id": "https://www.kritirai.com/tools/online-color-picker#breadcrumb" },
      inLanguage: "en-IN",
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://www.kritirai.com/tools/online-color-picker#breadcrumb",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.kritirai.com" },
        { "@type": "ListItem", position: 2, name: "Tools", item: "https://www.kritirai.com/tools" },
        { "@type": "ListItem", position: 3, name: "Color Picker", item: "https://www.kritirai.com/tools/online-color-picker" },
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
        <title>Online Color Picker | Free Design Tool by Kriti Rai</title>
        <meta
          name="description"
          content="Pick, convert, and copy HEX, RGB, and HSL color codes online with a free color picker tool for designers and developers by Kriti Rai."
        />
        <meta
          name="keywords"
          content="online color picker, HEX color picker, RGB to HEX converter, HSL color palette, free design tool, Kriti Rai"
        />
        <meta name="author" content="Kriti Rai" />
        <meta name="robots" content="index, follow, max-image-preview:large" />
        <link rel="canonical" href="https://www.kritirai.com/tools/online-color-picker" />
        <link rel="icon" href="/favicon.ico" />
        <link rel="alternate" hrefLang="x-default" href="https://www.kritirai.com/tools/online-color-picker" />
        <link rel="alternate" hrefLang="en-IN" href="https://www.kritirai.com/tools/online-color-picker" />
        <meta property="og:locale" content="en_IN" />
        <meta property="og:site_name" content="Kriti Rai" />
        <meta property="og:title" content="Online Color Picker | Free Design Tool by Kriti Rai" />
        <meta
          property="og:description"
          content="Pick, convert, and copy HEX, RGB, and HSL color codes online with a free color picker tool for designers and developers by Kriti Rai."
        />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://www.kritirai.com/tools/online-color-picker" />
        <meta property="og:image" content="https://www.kritirai.com/assets/images/color-picker.png" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:site" content="@dev_kritirai" />
        <meta name="twitter:creator" content="@dev_kritirai" />
        <meta name="twitter:title" content="Online Color Picker | Free Design Tool by Kriti Rai" />
        <meta
          name="twitter:description"
          content="Pick, convert, and copy HEX, RGB, and HSL color codes online with a free color picker tool for designers and developers by Kriti Rai."
        />
        <meta name="twitter:image" content="https://www.kritirai.com/assets/images/color-picker.png" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      </Head>

      <Color />
    </>
  );
}