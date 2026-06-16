import React from 'react';
import { Helmet } from 'react-helmet-async';

interface FAQ {
  question: string;
  answer: string;
}

interface SEOProps {
  title: string;
  description: string;
  name?: string;
  type?: string;
  keywords?: string[];
  url?: string;
  image?: string;
  faqs?: FAQ[];
  citations?: string[];
  authoritativeSources?: string[];
}

export default function SEO({
  title,
  description,
  name = "Ratan Tata Biography",
  type = "website",
  keywords = [],
  url = "https://example.com",
  image = "/images/Image2.jpeg",
  faqs = [],
  citations = [],
  authoritativeSources = []
}: SEOProps) {
  // AEO: Answer Engine Optimization Scheme (FAQPage)
  const faqSchema = faqs.length > 0 ? {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map(faq => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer
      }
    }))
  } : null;

  // GEO: Generative Engine Optimization specific schemas and context
  // Combining Person schema if it's a personality layout
  const personSchema = type === "profile" ? {
    "@context": "https://schema.org",
    "@type": "Person",
    "name": name,
    "description": description,
    "image": image,
    "url": url,
    "sameAs": authoritativeSources
  } : null;

  // Generic WebPage Schema with citations
  const webpageSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": title,
    "description": description,
    "url": url,
    "citation": citations
  };

  return (
    <Helmet>
      {/* Standard SEO */}
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords.join(', ')} />

      {/* Open Graph / Facebook */}
      <meta property="og:type" content={type} />
      <meta property="og:url" content={url} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={image} />

      {/* Twitter */}
      <meta property="twitter:card" content="summary_large_image" />
      <meta property="twitter:url" content={url} />
      <meta property="twitter:title" content={title} />
      <meta property="twitter:description" content={description} />
      <meta property="twitter:image" content={image} />

      {/* AEO: FAQ Schema */}
      {faqSchema && (
        <script type="application/ld+json">
          {JSON.stringify(faqSchema)}
        </script>
      )}

      {/* GEO: Context-rich Schema */}
      {personSchema && (
        <script type="application/ld+json">
          {JSON.stringify(personSchema)}
        </script>
      )}
      
      <script type="application/ld+json">
        {JSON.stringify(webpageSchema)}
      </script>
    </Helmet>
  );
}
