import { Helmet } from "react-helmet-async";
import { EXECUTIVE_PROFILE } from "../data/executiveData";

/**
 * SeoHead — Manages per-page document titles, Open Graph tags, and Person JSON-LD structured data.
 */
export function SeoHead({
  title,
  description,
  path = "/",
  includePersonSchema = false,
}) {
  const fullTitle = `${title} | ${EXECUTIVE_PROFILE.fullName}, ${EXECUTIVE_PROFILE.credentials}`;

  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: EXECUTIVE_PROFILE.fullName,
    honorificSuffix: EXECUTIVE_PROFILE.credentials,
    jobTitle:
      "Technical Director (NADIH) | Founder & CEO (JMSF Agribusiness Nigeria Ltd) | Executive Chairman (Greenport Nigeria Project)",
    description: EXECUTIVE_PROFILE.professionalBioLead,
    sameAs: [EXECUTIVE_PROFILE.linkedinUrl, EXECUTIVE_PROFILE.jmsfUrl],
    affiliation: [
      {
        "@type": "Organization",
        name: "Nigeria Agribusiness Data & Investment Hub (NADIH), Lagos Business School, Pan-Atlantic University",
      },
      {
        "@type": "Organization",
        name: "JMSF Agribusiness Nigeria Limited",
      },
      {
        "@type": "Organization",
        name: "Greenport Nigeria Project",
      },
      {
        "@type": "Organization",
        name: "Institute of Agribusiness Management Nigeria (IAMN)",
      },
    ],
    alumniOf: [
      {
        "@type": "CollegeOrUniversity",
        name: "Lagos Business School, Pan-Atlantic University",
      },
      {
        "@type": "CollegeOrUniversity",
        name: "Rivers State University of Science and Technology",
      },
      {
        "@type": "CollegeOrUniversity",
        name: "University of Ibadan",
      },
    ],
  };

  return (
    <Helmet>
      <html lang="en" />
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content="website" />
      <meta property="og:url" content={path} />
      <meta property="og:image" content="/images/richard-portrait.jpg" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      {includePersonSchema && (
        <script type="application/ld+json">
          {JSON.stringify(personSchema)}
        </script>
      )}
    </Helmet>
  );
}
