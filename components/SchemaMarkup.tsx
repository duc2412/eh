'use client';

import Script from 'next/script';

interface SchemaMarkupProps {
  data?: any;
}

export default function SchemaMarkup({ data }: SchemaMarkupProps) {
  // If custom data is provided, use it
  if (data) {
    const schemaData = typeof data === 'string' ? JSON.parse(data) : data;
    return (
      <Script
        id="schema-markup-custom"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schemaData)
        }}
      />
    );
  }

  // Otherwise, use default organization schema
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "Nguyen Minh Khang",
    "alternateName": ["Công ty Nguyen Minh Khang", "Thiết kế xây dựng Nguyen Minh Khang", "Xây dựng Nguyen Minh Khang"],
    "url": "https://nmkarch.com",
    "logo": "https://nmkarch.com/images/icon.png",
    "description": "Nguyen Minh Khang - Công ty thiết kế xây dựng uy tín tại TP.HCM, chuyên thiết kế và thi công xây dựng trọn gói, thiết kế nhà phố, nhà hiện đại.",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Thành Phố Hồ Chí Minh",
      "addressCountry": "VN"
    },
    "sameAs": [
      "https://www.facebook.com/nmkarch",
      "https://www.youtube.com/nmkarch"
    ],
    "contactPoint": {
      "@type": "ContactPoint",
      "contactType": "Customer Service",
      "telephone": "+84-xxx-xxx-xxx",
      "areaServed": "VN",
      "availableLanguage": "Vietnamese"
    },
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "4.9",
      "reviewCount": "500"
    }
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Nguyen Minh Khang",
        "item": "https://nmkarch.com"
      }
    ]
  };

  return (
    <>
      <Script
        id="organization-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <Script
        id="breadcrumb-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
    </>
  );
}
