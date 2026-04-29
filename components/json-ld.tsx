import { SITE_NAME, SITE_TAGLINE, SITE_URL } from "@/lib/config/site";

export function OrganizationJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: SITE_NAME,
    description: SITE_TAGLINE,
    url: SITE_URL,
    areaServed: "IT",
    serviceType: [
      "Consulenza energetica",
      "Calcolo bolletta luce",
      "Simulatore bolletta gas",
      "Confronto tariffe luce e gas",
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
