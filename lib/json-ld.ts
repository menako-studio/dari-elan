export function generatePersonJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Elan Budikusumah",
    alternateName: "dari elan",
    jobTitle: "Photographer",
    url: "https://darielan.com",
    email: "mailto:elan@darielan.com",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Bali",
      addressCountry: "Indonesia",
    },
    sameAs: [
      "https://www.instagram.com/elanbudikusumah",
      "https://www.behance.net/elanobrokoli",
      "https://www.linkedin.com/in/elan-budikusumah-764072140/",
    ],
  };
}
