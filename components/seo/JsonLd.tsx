import { SEO_CONFIG } from "@/lib/seo";
import { SITE_CONFIG } from "@/lib/site-config";

export function JsonLd() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        name: SITE_CONFIG.name,
        url: SEO_CONFIG.siteUrl,
        description: SEO_CONFIG.description,
      },
      {
        "@type": "Organization",
        name: SITE_CONFIG.name,
        url: SEO_CONFIG.siteUrl,
        sameAs: [SITE_CONFIG.telegramUrl, SITE_CONFIG.twitterUrl],
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
