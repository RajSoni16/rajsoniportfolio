import { PortfolioPage } from "@/components/portfolio/portfolio-page";
import { contact, services } from "@/data/portfolio";

const structuredData = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Raj Soni",
  jobTitle: "DevOps Engineer and Cloud Consultant",
  email: `mailto:${contact.email}`,
  telephone: contact.phoneHref,
  url: "https://raj-soni.dev",
  sameAs: [contact.linkedin, contact.github],
  knowsAbout: [
    "AWS infrastructure",
    "Linux administration",
    "CI/CD automation",
    "Website deployment",
    "Server migration",
    "Performance optimization",
  ],
  makesOffer: services.map((service) => ({
    "@type": "Offer",
    itemOffered: {
      "@type": "Service",
      name: service.title,
      description: service.copy,
    },
  })),
};

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <PortfolioPage />
    </>
  );
}
