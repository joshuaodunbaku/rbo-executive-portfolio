import { Link } from "react-router-dom";
import { SeoHead } from "../components/SeoHead";
import { Reveal } from "../components/Reveal";
import { ExecutiveCtaBand } from "../components/ExecutiveCtaBand";
import {
  CAREER_TIMELINE,
  EDUCATION_QUALIFICATIONS,
  EXECUTIVE_PROFILE,
  HONOURS_AWARDS,
  PROFESSIONAL_AFFILIATIONS,
} from "../data/executiveData";

const LEADERSHIP_PHILOSOPHY = [
  {
    index: "01",
    title: "Evidence Before Intervention",
    body: "Durable agricultural policy and capital allocation depend on rigorous, nationally representative data. Closing fragmentation across existing institutional datasets is foundational to investment confidence.",
  },
  {
    index: "02",
    title: "Market-Led, Commercially Viable Systems",
    body: "Temporary subsidies rarely transform food systems. Enduring impact emerges when private-sector actors, farmers, traders, and processors share aligned commercial incentives that reward quality and efficiency.",
  },
  {
    index: "03",
    title: "Inclusive Participation Across the Value Chain",
    body: "Smallholder farmers–particularly women producers and rural processors–form the bedrock of domestic food supply. Structural bottlenecks such as land tenure, extension gaps, and post-harvest waste must be addressed deliberately.",
  },
  {
    index: "04",
    title: "Institutional Collaboration & Governance",
    body: "No single ministry, business school, donor, or enterprise can transform a sector in isolation. Effective public-private partnerships anchor accountability, knowledge transfer, and long-term continuity.",
  },
];

/**
 * AboutPage – Executive biography, career journey, education, international training,
 * professional memberships, and leadership philosophy of Richard Ogundele, FIAMN.
 */
export function AboutPage() {
  const academicDegrees = EDUCATION_QUALIFICATIONS.filter(
    (e) => e.category === "Academic Degree",
  );
  const executiveTraining = EDUCATION_QUALIFICATIONS.filter(
    (e) => e.category === "Executive & International Training",
  );

  return (
    <>
      <SeoHead
        title="About Richard Ogundele"
        description="Executive biography, 25+ year career journey, academic qualifications, international executive training, fellowships, and leadership philosophy of Richard Ogundele, FIAMN."
        path="/about"
        includePersonSchema
      />

      {/* Editorial Page Header */}
      <section className="page-hero-band">
        <div className="container">
          <nav className="breadcrumb-editorial" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <i className="bi bi-chevron-right small" aria-hidden="true" />
            <span aria-current="page">About Richard</span>
          </nav>
          <span className="editorial-eyebrow editorial-eyebrow-light">
            Executive Biography &amp; Credentials
          </span>
          <h1 className="mb-3" style={{ maxWidth: "820px" }}>
            Over 25 Years Advancing Competitive, Evidence-Led Agriculture in
            Nigeria &amp; Africa
          </h1>
          <p
            className="mb-0"
            style={{ maxWidth: "700px", fontSize: "1.06rem" }}
          >
            Combining scientific foundations in plant biology and environmental
            management with international development rigour, executive business
            education, and hands-on private-sector leadership.
          </p>
        </div>
      </section>

      {/* Biography & Executive Portrait */}
      <section className="section-pad section-surface">
        <div className="container">
          <div className="row g-5 align-items-start">
            <div className="col-lg-4">
              <Reveal>
                <div className="editorial-card-static p-3 mb-4">
                  <div
                    className="media-frame mb-3"
                    style={{ aspectRatio: "4 / 4.8" }}
                  >
                    <img
                      src={EXECUTIVE_PROFILE.portrait}
                      alt={EXECUTIVE_PROFILE.portraitAlt}
                      style={{ objectPosition: "center top" }}
                    />
                  </div>
                  <div className="px-2 pb-2">
                    <h2 className="h4 mb-1">{EXECUTIVE_PROFILE.displayName}</h2>
                    <p
                      className="small fw-semibold mb-3"
                      style={{ color: "var(--color-emerald-accessible)" }}
                    >
                      Agribusiness &amp; Private-Sector Development Executive
                    </p>

                    <div className="d-flex flex-column gap-2 small border-top pt-3">
                      <div className="d-flex gap-2">
                        <i
                          className="bi bi-geo-alt mt-1"
                          style={{ color: "var(--color-forest)" }}
                          aria-hidden="true"
                        />
                        <span>Abuja (FCT) &amp; Lagos, Nigeria</span>
                      </div>
                      <div className="d-flex gap-2">
                        <i
                          className="bi bi-award mt-1"
                          style={{ color: "var(--color-forest)" }}
                          aria-hidden="true"
                        />
                        <span>
                          Fellow, Institute of Agribusiness Management Nigeria
                          (FIAMN)
                        </span>
                      </div>
                      <div className="d-flex gap-2">
                        <i
                          className="bi bi-mortarboard mt-1"
                          style={{ color: "var(--color-forest)" }}
                          aria-hidden="true"
                        />
                        <span>
                          Lagos Business School (AgMP) &middot; M.Phil. &middot;
                          B.Sc.
                        </span>
                      </div>
                    </div>

                    <div className="d-grid gap-2 mt-4">
                      <Link
                        to="/contact"
                        className="btn-executive btn-executive-primary"
                      >
                        <span>Request Advisory or Speaking</span>
                      </Link>
                      <a
                        href={EXECUTIVE_PROFILE.linkedinUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-executive btn-executive-outline"
                      >
                        <i className="bi bi-linkedin" aria-hidden="true" />
                        <span>View LinkedIn Profile</span>
                      </a>
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>

            <div className="col-lg-8">
              <Reveal delay={0.08}>
                <span className="editorial-eyebrow">
                  Professional Biography
                </span>
                <h2 className="mb-4">
                  From Scientific Foundations to National Agribusiness Systems
                  Leadership
                </h2>

                <p className="editorial-lead">
                  {EXECUTIVE_PROFILE.professionalBioLead}
                </p>

                <p>
                  Richard currently serves in three complementary executive
                  capacities at the intersection of agricultural intelligence,
                  private-sector advisory, and modern horticultural production.
                  As{" "}
                  <strong>
                    Technical Director of the Nigeria Agribusiness Data &amp;
                    Investment Hub (NADIH)
                  </strong>
                  , anchored at Lagos Business School, Pan-Atlantic University,
                  he leads ecosystem diagnostics and technical architecture
                  aimed at coordinating fragmented agricultural datasets into
                  reliable intelligence for policymakers, investors, and
                  food-systems institutions.
                </p>

                <p>
                  He is the{" "}
                  <strong>
                    Founder and Chief Executive Officer of JMSF Agribusiness
                    Nigeria Limited
                  </strong>
                  –an agricultural advisory and private-sector development
                  consultancy established in 2018 that has delivered research,
                  value-chain diagnostics, investor facilitation, and
                  smallholder capacity-building programmes for leading
                  institutions including the World Bank, IITA, UK FCDO (DFID),
                  GIZ, ILO, the Dutch and Danish Governments, Heifer
                  International, TechnoServe, IFDC, GAIN, Pyxera Global, AFOS
                  Foundation, and GBfoods. In parallel, since May 2022, he has
                  served as{" "}
                  <strong>
                    Executive Chairman of the Greenport Nigeria Project
                  </strong>
                  , advancing Controlled Environment Agriculture (CEA) and the
                  Greenport Nigeria Impact Cluster Programme.
                </p>

                <p>
                  Prior to founding JMSF Agribusiness, Richard spent a decade in
                  senior international development leadership roles–first with
                  German Technical and International Cooperation (
                  <strong>GTZ / GIZ</strong>, 2007–2012) as Agribusiness
                  Programme Promotion Officer and Value Chain Adviser, and
                  subsequently with{" "}
                  <strong>Coffey International Nigeria</strong> on the UK
                  DFID-funded Growth and Employment in States (
                  <strong>GEMS4</strong>) Wholesale &amp; Retail Market Sector
                  Development Project (2012–2017), rising from Interventions
                  Manager to Group Intervention Manager (GIM).
                </p>

                <p className="mb-0">
                  During his tenure on DFID GEMS4, Richard spearheaded Nigeria's
                  watershed Good Handling Practices (GHP) and Returnable Plastic
                  Crates (RPC) intervention in the tomato supply
                  chain–confronting documented average 41% transit damage in
                  woven raffia baskets and forging formal B2B supply contracts
                  with High-Value Markets such as Shoprite. That work earned him
                  two national honours in November 2015: the{" "}
                  <strong>Agric Legend of the Year</strong> award from the
                  Centre for Values and Leadership (CVL) at Lagos Business
                  School and the <strong>Agriculture Sector Achiever</strong>{" "}
                  award at the Nigeria Agriculture Awards (NAA 2015).
                </p>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Scroll-Based Executive Experience Timeline */}
      <section className="section-pad border-top">
        <div className="container">
          <Reveal>
            <div className="mb-5" style={{ maxWidth: "740px" }}>
              <span className="editorial-eyebrow">
                Executive Leadership Experience
              </span>
              <h2 className="mb-2">
                Career Progression &amp; Senior Appointments
              </h2>
              <p className="mb-0">
                A progressive record across multilateral cooperation, bilateral
                market systems programmes, commercial agribusiness consulting,
                and national agricultural data governance.
              </p>
            </div>
          </Reveal>

          <div className="timeline-track">
            {CAREER_TIMELINE.map((role, idx) => (
              <Reveal key={role.id} delay={idx * 0.05}>
                <div className="timeline-item">
                  <span
                    className={`timeline-node ${
                      role.isCurrent ? "timeline-node-active" : ""
                    }`}
                    aria-hidden="true"
                  />
                  <div className="editorial-card-static">
                    <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-1">
                      <span className="timeline-period mb-0">
                        {role.period}
                      </span>
                      <span
                        className="small"
                        style={{ color: "var(--ink-muted)" }}
                      >
                        <i className="bi bi-geo-alt me-1" aria-hidden="true" />
                        {role.location}
                      </span>
                    </div>
                    <h3 className="h4 mb-1">{role.role}</h3>
                    <p
                      className="small fw-semibold mb-3"
                      style={{ color: "var(--color-forest)" }}
                    >
                      {role.organisation}
                    </p>
                    <p className="mb-3">{role.summary}</p>
                    <ul className="list-unstyled mb-0 d-flex flex-column gap-2">
                      {role.verifiedHighlights.map((item) => (
                        <li
                          key={item}
                          className="d-flex align-items-start gap-2 small"
                        >
                          <i
                            className="bi bi-check2-circle mt-1"
                            style={{ color: "var(--color-emerald-accessible)" }}
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Education, Executive Training & Academic Credentials */}
      <section className="section-pad section-surface border-top border-bottom">
        <div className="container">
          <Reveal>
            <div className="mb-5" style={{ maxWidth: "740px" }}>
              <span className="editorial-eyebrow">
                Academic &amp; Executive Formation
              </span>
              <h2 className="mb-2">
                Education, Qualifications &amp; International Executive Training
              </h2>
              <p className="mb-0">
                Grounded in plant sciences and environmental management,
                reinforced by executive agribusiness leadership training across
                Nigeria, Germany, Italy, India, and the United Kingdom.
              </p>
            </div>
          </Reveal>

          <div className="row g-4">
            {/* Academic Degrees */}
            <div className="col-lg-5">
              <Reveal>
                <h3 className="h5 mb-3 d-flex align-items-center gap-2">
                  <i
                    className="bi bi-mortarboard"
                    style={{ color: "var(--color-emerald-accessible)" }}
                    aria-hidden="true"
                  />
                  <span>University Degrees</span>
                </h3>
                <div className="d-flex flex-column gap-3">
                  {academicDegrees.map((edu) => (
                    <div key={edu.id} className="editorial-card p-4">
                      <div className="d-flex gap-3">
                        {edu.logo && (
                          <div className="logo-container-lg">
                            <img
                              src={edu.logo}
                              alt={edu.logoAlt}
                              loading="lazy"
                            />
                          </div>
                        )}
                        <div className="flex-grow-1">
                          <span className="editorial-badge mb-2">{edu.year}</span>
                          <h4 className="h5 mb-1">{edu.qualification}</h4>
                          <p
                            className="small fw-semibold mb-1"
                            style={{ color: "var(--color-forest)" }}
                          >
                            {edu.institution}
                          </p>
                          <p
                            className="small mb-1"
                            style={{ color: "var(--ink-muted)" }}
                          >
                            <i className="bi bi-geo-alt me-1" aria-hidden="true" />
                            {edu.location}
                          </p>
                          {edu.specialization && (
                            <p className="small mb-0 mt-2">
                              <strong>Focus:</strong> {edu.specialization}
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </Reveal>
            </div>

            {/* Executive & International Programmes */}
            <div className="col-lg-7">
              <Reveal delay={0.08}>
                <h3 className="h5 mb-3 d-flex align-items-center gap-2">
                  <i
                    className="bi bi-globe-europe-africa"
                    style={{ color: "var(--color-emerald-accessible)" }}
                    aria-hidden="true"
                  />
                  <span>
                    Executive Education &amp; International Specialist
                    Programmes
                  </span>
                </h3>
                <div className="row g-3">
                  {executiveTraining.map((edu) => (
                    <div key={edu.id} className="col-md-6">
                      <div className="editorial-card p-4 h-100">
                        <div className="d-flex gap-3">
                          {edu.logo && (
                            <div className="logo-container-md">
                              <img
                                src={edu.logo}
                                alt={edu.logoAlt}
                                loading="lazy"
                              />
                            </div>
                          )}
                          <div className="flex-grow-1">
                            <span className="editorial-badge mb-2">{edu.year}</span>
                            <h4 className="h6 fw-semibold mb-2">
                              {edu.qualification}
                            </h4>
                            <p
                              className="small fw-medium mb-1"
                              style={{ color: "var(--color-forest)" }}
                            >
                              {edu.institution}
                            </p>
                            <p
                              className="small mb-0"
                              style={{ color: "var(--ink-muted)" }}
                            >
                              {edu.location}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Fellowships, Memberships & Verified Honours */}
      <section className="section-pad">
        <div className="container">
          <div className="row g-5">
            <div className="col-lg-7">
              <Reveal>
                <span className="editorial-eyebrow">Professional Standing</span>
                <h2 className="h3 mb-4">
                  Memberships, Fellowships &amp; Affiliations
                </h2>
                <div className="d-flex flex-column gap-3">
                  {PROFESSIONAL_AFFILIATIONS.map((aff) => (
                    <div
                      key={aff.organisation}
                      className="editorial-card p-4"
                    >
                      <div className="d-flex gap-3">
                        {aff.logo && (
                          <div className="logo-container-md">
                            <img
                              src={aff.logo}
                              alt={aff.logoAlt}
                              loading="lazy"
                            />
                          </div>
                        )}
                        <div className="flex-grow-1">
                          <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-1">
                            <h3 className="h5 mb-0">{aff.organisation}</h3>
                            <span className="editorial-badge">{aff.period}</span>
                          </div>
                          <p
                            className="small fw-semibold mb-2"
                            style={{ color: "var(--color-forest)" }}
                          >
                            {aff.role}
                          </p>
                          <p className="small mb-0">{aff.description}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </Reveal>
            </div>

            <div className="col-lg-5">
              <Reveal delay={0.08}>
                <span className="editorial-eyebrow">Verified Recognition</span>
                <h2 className="h3 mb-4">Industry Honours</h2>
                <div className="d-flex flex-column gap-3">
                  {HONOURS_AWARDS.map((award) => (
                    <div
                      key={award.id}
                      className="editorial-card-static p-4"
                      style={{ borderLeft: "4px solid var(--color-emerald)" }}
                    >
                      <span
                        className="small fw-semibold text-uppercase"
                        style={{
                          color: "var(--color-emerald-accessible)",
                          letterSpacing: "0.08em",
                        }}
                      >
                        {award.date}
                      </span>
                      <h3 className="h5 mt-1 mb-1">{award.title}</h3>
                      <p
                        className="small fw-medium mb-2"
                        style={{ color: "var(--color-forest)" }}
                      >
                        {award.issuer}
                      </p>
                      <p className="small mb-0">{award.citation}</p>
                    </div>
                  ))}
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Leadership Philosophy & Strategic Interests */}
      <section className="section-pad section-subtle border-top">
        <div className="container">
          <Reveal>
            <div className="mb-5" style={{ maxWidth: "740px" }}>
              <span className="editorial-eyebrow">Guiding Principles</span>
              <h2 className="mb-2">
                Leadership Philosophy &amp; Strategic Interests
              </h2>
              <p className="mb-0">
                Core convictions shaping Richard's work across policy dialogue,
                agribusiness advisory, agricultural data systems, and enterprise
                transformation.
              </p>
            </div>
          </Reveal>

          <div className="row g-4">
            {LEADERSHIP_PHILOSOPHY.map((item, idx) => (
              <div key={item.index} className="col-md-6">
                <Reveal delay={(idx % 2) * 0.08} className="h-100">
                  <div className="editorial-card">
                    <span className="editorial-index d-block mb-2">
                      {item.index}
                    </span>
                    <h3 className="h4 mb-2">{item.title}</h3>
                    <p className="mb-0">{item.body}</p>
                  </div>
                </Reveal>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ExecutiveCtaBand
        heading="Explore Advisory, Governance or Speaking Collaborations"
        description="Connect directly regarding institutional leadership roles, board advisory, agribusiness strategy, or keynote speaking invitations."
      />
    </>
  );
}
