import { Link } from "react-router-dom";
import { SeoHead } from "../components/SeoHead";
import { Reveal } from "../components/Reveal";
import { ExecutiveCtaBand } from "../components/ExecutiveCtaBand";
import { EXPERTISE_DOMAINS } from "../data/executiveData";

const SERVICES_OVERVIEW = [
  {
    icon: "bi-briefcase",
    title: "Advisory & Strategy",
    services: [
      "Management Consulting",
      "Strategic Planning",
      "Non-profit Consulting",
    ],
    description:
      "Senior-level diagnostics, strategy formulation and governance advisory for institutions, investors and programme sponsors navigating complex agricultural markets.",
  },
  {
    icon: "bi-search",
    title: "Research, Technical & Data Services",
    services: [
      "Research Skills",
      "Technical Support",
      "Data Reporting",
    ],
    description:
      "Field research, market diagnostics, evidence synthesis and structured reporting that convert fragmented agricultural data into defensible decisions.",
  },
  {
    icon: "bi-mortarboard",
    title: "Delivery, Training & Communication",
    services: [
      "Project Management",
      "Program Management",
      "Training",
      "Content Strategy",
    ],
    description:
      "End-to-end project and programme delivery, executive capacity-building, and communications that transfer technical knowledge to institutions and market actors.",
  },
];

const ENGAGEMENT_MODES = [
  "Technical Advisory",
  "Strategic Planning",
  "Project Leadership",
  "Programme Management",
  "Research & Analysis",
  "Training & Capacity Building",
];

const ENGAGEMENT_FORMATS = [
  {
    icon: "bi-compass",
    title: "Strategic Institutional Advisory",
    audience: "Governments, Ministries & Policy Institutions",
    description:
      "Evidence-based policy diagnostics, commodity competitiveness reviews, post-harvest logistics strategy, and public-private institutional architecture.",
  },
  {
    icon: "bi-diagram-3",
    title: "Agricultural Data & Ecosystem Design",
    audience: "Universities, Think Tanks & Data Consortia",
    description:
      "Agricultural intelligence hub frameworks, collaborative data governance, sub-national cluster mapping, and interoperable evidence infrastructure.",
  },
  {
    icon: "bi-briefcase",
    title: "Agribusiness Investment & Market Entry",
    audience: "Domestic & International Investors, Agribusiness Firms",
    description:
      "Value chain feasibility reviews, regulatory & trade policy risk analysis, aggregation hub structuring, and commercial off-take brokerage.",
  },
  {
    icon: "bi-people",
    title: "Programme Technical Direction & Evaluation",
    audience: "Development Partners, DFIs & International NGOs",
    description:
      "M4P market systems design, multi-state programme direction, smallholder livelihood capacity frameworks, and gender-inclusive value chain delivery.",
  },
];

/**
 * ExpertisePage – Detailed exposition of Richard Ogundele's eight core
 * agribusiness and private-sector development practice areas, anchored in field evidence.
 */
export function ExpertisePage() {
  return (
    <>
      <SeoHead
        title="Areas of Expertise"
        description="Technical advisory and professional services for agribusiness investment, market systems development, agricultural data and programme management — eight service areas across Nigeria and Africa."
        path="/expertise"
      />

      {/* Page Header Band */}
      <section className="page-hero-band">
        <div className="container">
          <nav className="breadcrumb-editorial" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <i className="bi bi-chevron-right small" aria-hidden="true" />
            <span aria-current="page">Areas of Expertise</span>
          </nav>
          <span className="editorial-eyebrow editorial-eyebrow-light">
            Executive Advisory &amp; Professional Services
          </span>
          <h1 className="mb-3" style={{ maxWidth: "820px" }}>
            Technical Advisory for Agribusiness Investment, Market Systems &amp;
            Agricultural Development
          </h1>
          <p
            className="mb-0"
            style={{ maxWidth: "710px", fontSize: "1.06rem" }}
          >
            Richard Ogundele is an agribusiness, market systems and project
            management development specialist providing technical advisory
            services for agribusiness investments — with Nigeria as the primary
            market and Africa as the broader focus. Eight interconnected service
            areas, forged over 25 years of operational delivery across Nigerian
            and African food systems and international development programmes.
          </p>
        </div>
      </section>

      {/* Professional Services Overview */}
      <section className="section-pad-sm section-surface">
        <div className="container">
          <Reveal>
            <div className="mb-4" style={{ maxWidth: "740px" }}>
              <span className="editorial-eyebrow">Professional Services</span>
              <h2 className="h3 mb-2">
                Advisory, Research &amp; Delivery Services
              </h2>
              <p className="mb-0">
                Beyond technical specialisation, Richard provides structured
                professional services to institutions, investors and programme
                sponsors — organised across three practice groups.
              </p>
            </div>
          </Reveal>

          <div className="row g-4">
            {SERVICES_OVERVIEW.map((group, idx) => (
              <div key={group.title} className="col-md-4">
                <Reveal delay={(idx % 3) * 0.08} className="h-100">
                  <div className="editorial-card h-100">
                    <span className="icon-frame mb-3" aria-hidden="true">
                      <i className={`bi ${group.icon}`} />
                    </span>
                    <h3 className="h5 mb-2">{group.title}</h3>
                    <p className="small mb-3">{group.description}</p>
                    <ul className="list-unstyled mb-0 d-flex flex-column gap-1">
                      {group.services.map((service) => (
                        <li
                          key={service}
                          className="d-flex align-items-start gap-2"
                          style={{ fontSize: "0.85rem" }}
                        >
                          <i
                            className="bi bi-check2 mt-1"
                            style={{
                              color: "var(--color-emerald-accessible)",
                              flexShrink: 0,
                            }}
                            aria-hidden="true"
                          />
                          <span>{service}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quick Smooth-Scroll Domain Index */}
      <section className="py-4 section-surface border-bottom">
        <div className="container">
          <div className="d-flex flex-wrap align-items-center gap-2">
            <span
              className="small fw-semibold text-uppercase me-2"
              style={{ color: "var(--ink-muted)", letterSpacing: "0.08em" }}
            >
              Jump to Domain:
            </span>
            {EXPERTISE_DOMAINS.map((domain) => (
              <a
                key={domain.id}
                href={`#${domain.id}`}
                className="filter-pill text-decoration-none"
                style={{ fontSize: "0.8rem", padding: "0.35rem 0.85rem" }}
              >
                {domain.index}. {domain.shortTitle}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Detailed 8 Service Areas Showcase */}
      <section className="section-pad">
        <div className="container">
          <Reveal>
            <div className="mb-5" style={{ maxWidth: "740px" }}>
              <span className="editorial-eyebrow">Service Areas</span>
              <h2 className="mb-2">
                Eight Advisory Service Areas &amp; Technical Foundation
              </h2>
              <p className="mb-0">
                Each service area sets out what the engagement involves, the
                challenges it addresses, Richard's applied experience, and the
                stakeholders it serves.
              </p>
            </div>
          </Reveal>

          <div className="d-flex flex-column gap-4">
            {EXPERTISE_DOMAINS.map((domain, idx) => (
              <Reveal key={domain.id} delay={0.04}>
                <article
                  id={domain.id}
                  className="editorial-card-static"
                  style={{ scrollMarginTop: "110px" }}
                >
                  <div className="row g-4 align-items-start">
                    {/* Left Column: Identity & Summary */}
                    <div className="col-lg-5">
                      <div className="d-flex align-items-center gap-3 mb-3">
                        <span className="icon-frame" aria-hidden="true">
                          <i className={`bi ${domain.icon}`} />
                        </span>
                        <div>
                          <span className="editorial-index d-block">
                            SERVICE AREA {domain.index}
                          </span>
                          <span
                            className="small"
                            style={{ color: "var(--ink-muted)" }}
                          >
                            Advisory Service Area
                          </span>
                        </div>
                      </div>
                      <h2 className="h3 mb-3">{domain.title}</h2>
                      <p className="mb-3">{domain.summary}</p>
                      <div className="d-flex flex-column gap-2 small">
                        <div>
                          <strong style={{ color: "var(--color-forest)" }}>
                            Challenges addressed:{" "}
                          </strong>
                          <span style={{ color: "var(--ink-primary)" }}>
                            {domain.challenges}
                          </span>
                        </div>
                        <div>
                          <strong style={{ color: "var(--color-forest)" }}>
                            Who it serves:{" "}
                          </strong>
                          <span style={{ color: "var(--ink-primary)" }}>
                            {domain.stakeholders}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Right Column: Core Capabilities + Applied Evidence */}
                    <div className="col-lg-7">
                      <div
                        className="p-4 rounded-3 mb-3"
                        style={{
                          backgroundColor: "var(--bg-canvas)",
                          border: "1px solid var(--border-subtle)",
                        }}
                      >
                        <h3
                          className="small fw-semibold text-uppercase mb-3"
                          style={{
                            color: "var(--color-forest)",
                            letterSpacing: "0.09em",
                          }}
                        >
                          Key Technical &amp; Advisory Capabilities
                        </h3>
                        <p
                          className="small mb-3"
                          style={{ color: "var(--ink-muted)" }}
                        >
                          What the service involves — drawn from capabilities
                          demonstrated in live engagements.
                        </p>
                        <ul className="list-unstyled mb-0 d-flex flex-column gap-2">
                          {domain.capabilities.map((cap) => (
                            <li
                              key={cap}
                              className="d-flex align-items-start gap-2"
                              style={{ fontSize: "0.93rem" }}
                            >
                              <i
                                className="bi bi-check2-circle mt-1"
                                style={{
                                  color: "var(--color-emerald-accessible)",
                                  flexShrink: 0,
                                }}
                                aria-hidden="true"
                              />
                              <span>{cap}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div
                        className="p-3 px-4 rounded-3 d-flex align-items-start gap-3"
                        style={{
                          backgroundColor: "var(--color-emerald-soft)",
                          borderLeft: "3px solid var(--color-emerald)",
                        }}
                      >
                        <i
                          className="bi bi-journal-check mt-1"
                          style={{
                            color: "var(--color-forest)",
                            fontSize: "1.1rem",
                            flexShrink: 0,
                          }}
                          aria-hidden="true"
                        />
                        <div className="small">
                          <strong style={{ color: "var(--color-forest)" }}>
                            Applied Field Evidence:{" "}
                          </strong>
                          <span style={{ color: "var(--ink-primary)" }}>
                            {domain.appliedEvidence}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                  {idx < EXPERTISE_DOMAINS.length - 1 && (
                    <span className="visually-hidden">
                      End of domain {domain.index}
                    </span>
                  )}
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Advisory Engagement Models */}
      <section className="section-pad section-surface border-top">
        <div className="container">
          <Reveal>
            <div className="mb-4" style={{ maxWidth: "740px" }}>
              <span className="editorial-eyebrow">Engagement Formats</span>
              <h2 className="mb-2">
                How Institutions &amp; Investors Collaborate
              </h2>
              <p className="mb-0">
                Structured advisory, executive leadership, and technical
                direction formats tailored to institutional mandates across
                Nigeria and West Africa.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.05}>
            <div className="d-flex flex-wrap align-items-center gap-2 mb-5">
              <span
                className="small fw-semibold text-uppercase me-2"
                style={{ color: "var(--ink-muted)", letterSpacing: "0.08em" }}
              >
                Ways to engage:
              </span>
              {ENGAGEMENT_MODES.map((mode) => (
                <span
                  key={mode}
                  className="filter-pill"
                  style={{ fontSize: "0.8rem", padding: "0.35rem 0.85rem" }}
                >
                  {mode}
                </span>
              ))}
            </div>
          </Reveal>

          <div className="row g-4">
            {ENGAGEMENT_FORMATS.map((fmt, idx) => (
              <div key={fmt.title} className="col-md-6">
                <Reveal delay={(idx % 2) * 0.08} className="h-100">
                  <div className="editorial-card">
                    <span className="icon-frame mb-3" aria-hidden="true">
                      <i className={`bi ${fmt.icon}`} />
                    </span>
                    <p
                      className="small fw-semibold text-uppercase mb-1"
                      style={{
                        color: "var(--color-emerald-accessible)",
                        letterSpacing: "0.08em",
                      }}
                    >
                      {fmt.audience}
                    </p>
                    <h3 className="h4 mb-2">{fmt.title}</h3>
                    <p className="mb-0">{fmt.description}</p>
                  </div>
                </Reveal>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ExecutiveCtaBand
        eyebrow="Professional Enquiry"
        heading="Commission Technical Advisory, Research or Programme Leadership"
        description="Send a professional enquiry outlining your mandate — agribusiness investment advisory, market research, strategic planning, project or programme management, or training — and Richard will respond with a scoped proposal."
      />
    </>
  );
}
