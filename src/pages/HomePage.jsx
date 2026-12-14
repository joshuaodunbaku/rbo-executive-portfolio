import { useState } from "react";
import { Link } from "react-router-dom";
import { SeoHead } from "../components/SeoHead";
import { HeroCarousel } from "../components/HeroCarousel";
import { Reveal } from "../components/Reveal";
import { ExecutiveCtaBand } from "../components/ExecutiveCtaBand";
import { LightboxModal } from "../components/LightboxGallery";
import {
  CAREER_TIMELINE,
  CURRENT_APPOINTMENTS,
  EXECUTIVE_PROFILE,
  EXPERTISE_DOMAINS,
  FLAGSHIP_PROJECTS,
  INSTITUTIONAL_COLLABORATIONS,
  PUBLIC_MEDIA_APPEARANCES,
  PUBLICATIONS,
} from "../data/executiveData";
import styles from "./HomePage.module.css";

/**
 * HomePage – Flagship executive landing page for Richard Ogundele, FIAMN.
 */
export function HomePage() {
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [expandedTimeline, setExpandedTimeline] = useState(false);
  const [expandedIntro, setExpandedIntro] = useState(false);
  const projectLightboxImages = FLAGSHIP_PROJECTS.slice(0, 4).map((project) => ({
    id: project.id,
    src: project.image,
    alt: project.imageAlt,
    title: project.title,
    category: project.category,
    caption: project.summary,
  }));

  const openProjectInLightbox = (imageSrc) => {
    const matchIdx = projectLightboxImages.findIndex((img) => img.src === imageSrc);
    setLightboxIndex(matchIdx >= 0 ? matchIdx : 0);
  };

  return (
    <div>
      <SeoHead
        title="Agribusiness & Private-Sector Development Executive"
        description={EXECUTIVE_PROFILE.tagline}
        path="/"
        includePersonSchema
      />

      {/* 1. Executive Rotating Hero Carousel */}
      <HeroCarousel />

      {/* 2. Verified Institutional Credentials Strip */}
      <section
        className={styles.factStrip}
        aria-label="Verified executive overview"
      >
        <div className="container">
          <div className="row g-0 justify-content-center text-center text-sm-start">
            {/* col 1 */}
            <div className="col-3 col-md-6 col-lg-3">
              <div className={styles.factCell}>
                <p className={styles.factValue}>25+</p>
                <p className={styles.factLabel}>
                  <span className="d-none d-md-inline">Agricultural value chain, private-sector &amp; market systems leadership</span>
                  <span className="d-inline d-md-none">Years Experience</span>
                </p>
              </div>
            </div>
              {/* col 2 */}
            <div className="col-3 col-md-6 col-lg-3">
              <div className={styles.factCell}>
                <p className={styles.factValue}>3</p>
                <p className={styles.factLabel}>
                  <span className="d-none d-md-inline">Technical Director (NADIH · LBS), CEO (JMSF), Chair (Greenport Ng)</span>
                  <span className="d-inline d-md-none">Executive Roles</span>
                </p>
              </div>
            </div>
            <div className="col-3 col-md-6 col-lg-3">
              <div className={styles.factCell}>
                <p className={styles.factValue}>18</p>
                <p className={styles.factLabel}>
                  <span className="d-none d-md-inline">National rice cluster mapping &amp; multi-chain sector intelligence</span>
                  <span className="d-inline d-md-none">States Mapped</span>
                </p>
              </div>
            </div>
            <div className="col-3 col-md-6 col-lg-3">
              <div className={styles.factCell}>
                <p className={styles.factValue}>2015</p>
                <p className={styles.factLabel}>
                  <span className="d-none d-md-inline">CVL Agric Legend of the Year &amp; NAA Agriculture Sector Achiever</span>
                  <span className="d-inline d-md-none">Dual Honours</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Concise Executive Introduction & Professional Positioning */}
      <section className="section-pad">
        <div className="container">
          <div className="row g-4 g-lg-5 align-items-start">
            <div className="col-lg-5">
              <Reveal>
                <span className="editorial-eyebrow">Executive Positioning</span>
                <h2 className="mb-3">
                  Bridging Policy, Market Systems, Data Infrastructure, and
                  Private Capital
                </h2>
                <p className="mb-0" style={{ color: "var(--ink-muted)" }}>
                  Fellow, Institute of Agribusiness Management Nigeria (FIAMN)
                  &middot; Alumnus, Lagos Business School (AgMP)
                </p>
              </Reveal>
            </div>
            <div className="col-lg-7">
              <Reveal delay={0.1}>
                <p className="editorial-lead">
                  {EXECUTIVE_PROFILE.professionalBioLead}
                </p>
                <p className="d-md-block d-none">
                  Across executive advisory engagements, bilateral development
                  programmes (including UK DFID/FCDO and German International
                  Cooperation GIZ), and institutional governance roles, Richard
                  has consistently focused on solving structural bottlenecks
                  across Nigeria's food economy–from eliminating post-harvest
                  waste in perishable corridors to coordinating national
                  agricultural intelligence at Lagos Business School.
                </p>
                <div className="d-md-none">
                  {!expandedIntro ? (
                    <p>
                      Across executive advisory engagements, bilateral development
                      programmes (including UK...
                    </p>
                  ) : (
                    <p>
                      Across executive advisory engagements, bilateral development
                      programmes (including UK DFID/FCDO and German International
                      Cooperation GIZ), and institutional governance roles, Richard
                      has consistently focused on solving structural bottlenecks
                      across Nigeria's food economy–from eliminating post-harvest
                      waste in perishable corridors to coordinating national
                      agricultural intelligence at Lagos Business School.
                    </p>
                  )}
                  <button
                    className="btn btn-link p-0 fw-semibold mt-2"
                    style={{ color: "var(--color-emerald-accessible)" }}
                    onClick={() => setExpandedIntro(!expandedIntro)}
                  >
                    {expandedIntro ? (
                      <>
                        <span>Show Less</span>
                        <i className="bi bi-chevron-up ms-1" aria-hidden="true" />
                      </>
                    ) : (
                      <>
                        <span>Read More</span>
                        <i className="bi bi-chevron-down ms-1" aria-hidden="true" />
                      </>
                    )}
                  </button>
                </div>
                <div className="d-flex flex-wrap gap-3 mt-4">
                  <Link
                    to="/about"
                    className="btn-executive btn-executive-primary"
                  >
                    <span>Read Full Biography</span>
                    <i className="bi bi-arrow-right" aria-hidden="true" />
                  </Link>
                  <Link
                    to="/leadership-projects"
                    className="btn-executive btn-executive-outline"
                  >
                    <span>Review Track Record</span>
                  </Link>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Current Executive Leadership Appointments */}
      <section className="section-pad section-surface border-top border-bottom">
        <div className="container">
          {/* Executive Mandates Section */}
          <Reveal>
            <div className="row align-items-end mb-5 g-3">
              <div className="col-lg-8">
                <span className="editorial-eyebrow">
                  Current Executive Mandates
                </span>
                <h2 className="mb-2">Active Leadership Appointments</h2>
                <p className="mb-0">
                  Directing technical data architecture, agribusiness investment
                  advisory, and controlled-environment horticulture initiatives
                  shaping Nigeria's modern agricultural ecosystem.
                </p>
              </div>
              <div className="col-lg-4 text-lg-end">
                <Link
                  to="/leadership-projects"
                  className="btn-executive btn-executive-outline"
                >
                  <span>Full Leadership Portfolio</span>
                  <i className="bi bi-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </Reveal>

          {/* Appointment Cards */}
          <div className="row g-4">
            {CURRENT_APPOINTMENTS.map((item, idx) => (
              <div key={item.id} className="col-lg-4">
                <Reveal delay={idx * 0.08} className="h-100">
                  <article className="editorial-card d-flex flex-column">
                    <div className={styles.mandateAccent} aria-hidden="true" />
                    {item.image && (
                      <div
                        className="mb-3 rounded overflow-hidden"
                        style={{ height: "180px", backgroundColor: "var(--bg-subtle)" }}
                      >
                        <img
                          src={item.image}
                          alt={item.imageAlt || item.organisation}
                          className="w-100 h-100 object-fit-cover"
                          style={{ objectPosition: "center 20%" }}
                        />
                      </div>
                    )}
                    <div className={styles.mandateCardTop}>
                      <span className="icon-frame" aria-hidden="true">
                        <i className={`bi ${item.icon}`} />
                      </span>
                      <span className="editorial-badge">{item.period}</span>
                    </div>

                    <p
                      className="small fw-semibold text-uppercase mb-1"
                      style={{
                        color: "var(--color-emerald-accessible)",
                        letterSpacing: "0.08em",
                      }}
                    >
                      {item.role}
                    </p>
                    <h3 className="mb-2">{item.organisation}</h3>
                    {item.anchor && (
                      <p
                        className="small mb-3"
                        style={{ color: "var(--ink-muted)", fontWeight: 500 }}
                      >
                        <i className="bi bi-building me-1" aria-hidden="true" />
                        {item.anchor}
                      </p>
                    )}

                    <p
                      className="mb-4 flex-grow-1"
                      style={{ fontSize: "0.94rem" }}
                    >
                      {item.summary}
                    </p>

                    <div className="d-flex flex-wrap gap-2 pt-3 border-top">
                      {item.focusAreas.map((tag) => (
                        <span
                          key={tag}
                          className="small px-2 py-1 rounded"
                          style={{
                            backgroundColor: "var(--bg-subtle)",
                            color: "var(--ink-primary)",
                            fontSize: "0.78rem",
                            fontWeight: 500,
                          }}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </article>
                </Reveal>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Scroll-Based Storytelling: Executive Career & Impact Timeline */}
      <section className="section-pad">
        <div className="container">
          <div className="row g-3">
            <div className="col-lg-4">
              <Reveal>
                <div style={{ position: "sticky", top: "110px" }}>
                  <span className="editorial-eyebrow">
                    Chronological Trajectory
                  </span>
                  <h2 className="mb-3">
                    Two and a Half Decades of Documented Field &amp;
                    Institutional Leadership
                  </h2>
                  <p className="mb-4">
                    From German International Cooperation (GTZ/GIZ) and UK
                    DFID's GEMS4 programme to founding JMSF Agribusiness,
                    chairing Greenport Nigeria, and directing NADIH at Lagos
                    Business School.
                  </p>
                  <Link
                    to="/about"
                    className="btn-executive btn-executive-outline"
                  >
                    <span>Education &amp; Credentials</span>
                    <i className="bi bi-arrow-right" aria-hidden="true" />
                  </Link>
                </div>
              </Reveal>
            </div>

            <div className="col-lg-8">
              <div className="timeline-track">
                {(expandedTimeline ? CAREER_TIMELINE : CAREER_TIMELINE.slice(0, 3)).map((milestone, idx) => (
                  <Reveal key={milestone.id} delay={idx * 0.06}>
                    <div className="timeline-item">
                      <span
                        className={`timeline-node ${
                          milestone.isCurrent ? "timeline-node-active" : ""
                        }`}
                        aria-hidden="true"
                      />
                      <div className={styles.timelineCard}>
                        <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-1">
                          <span className="timeline-period mb-0">
                            {milestone.period}
                          </span>
                          <span
                            className="small"
                            style={{ color: "var(--ink-muted)" }}
                          >
                            <i
                              className="bi bi-geo-alt me-1"
                              aria-hidden="true"
                            />
                            {milestone.location}
                          </span>
                        </div>
                        <h3 className="h5 mb-1">{milestone.role}</h3>
                        <p
                          className="small fw-semibold mb-3"
                          style={{ color: "var(--color-forest)" }}
                        >
                          {milestone.organisation}
                        </p>
                        <p className="mb-3" style={{ fontSize: "0.94rem" }}>
                          {milestone.summary}
                        </p>
                        <div>
                          {milestone.verifiedHighlights.map((highlight) => (
                            <div key={highlight} className={styles.checkItem}>
                              <i
                                className="bi bi-check2-circle"
                                aria-hidden="true"
                              />
                              <span>{highlight}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>
              {!expandedTimeline && (
                <div className="text-center mt-4">
                  <button
                    className="btn-executive btn-executive-outline"
                    onClick={() => setExpandedTimeline(true)}
                  >
                    <span>View Full Timeline</span>
                    <i className="bi bi-arrow-down" aria-hidden="true" />
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 6. Selected Flagship Projects & Verified Evidence (Interactive Lightbox Enabled) */}
      <section className="section-pad section-surface">
        <div className="container">
          <Reveal>
            <div className="row align-items-end mb-5 g-3">
              <div className="col-lg-8">
                <span className="editorial-eyebrow">
                  Verified Project Evidence
                </span>
                <h2 className="mb-2">Selected Flagship Initiatives</h2>
                <p className="mb-0">
                  Documented interventions across agricultural data governance,
                  post-harvest reform, national commodity mapping, protected
                  horticulture, and rural livelihood strengthening. Select any
                  photograph to inspect in full-screen gallery view.
                </p>
              </div>
              <div className="col-lg-4 text-lg-end">
                <div className="d-flex flex-column flex-sm-row gap-2 justify-content-lg-end">
                  <Link
                    to="/leadership-projects"
                    className="btn-executive btn-executive-outline"
                  >
                    <span>All Projects &amp; Archive</span>
                    <i className="bi bi-arrow-right" aria-hidden="true" />
                  </Link>
                  <Link
                    to="/gallery"
                    className="btn-executive btn-executive-outline"
                  >
                    <span>Explore Full Project Gallery</span>
                    <i className="bi bi-images" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>

          <div className="row g-4">
            {FLAGSHIP_PROJECTS.slice(0, 4).map((project, idx) => (
              <div key={project.id} className="col-lg-6">
                <Reveal delay={(idx % 2) * 0.08} className="h-100">
                  <article className="editorial-card d-flex flex-column">
                    <div
                      className={`media-frame media-frame-interactive ${styles.projectThumb}`}
                      role="button"
                      tabIndex={0}
                      onClick={() => openProjectInLightbox(project.image)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          openProjectInLightbox(project.image);
                        }
                      }}
                      aria-label={`Inspect photograph for ${project.title} in lightbox`}
                    >
                      <img src={project.image} alt={project.imageAlt} />
                      <span className="media-zoom-hint" aria-hidden="true">
                        <i className="bi bi-arrows-fullscreen" />
                      </span>
                    </div>

                    <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-2">
                      <span className="editorial-badge">
                        {project.category}
                      </span>
                      <span
                        className="small"
                        style={{ color: "var(--ink-muted)" }}
                      >
                        {project.period}
                      </span>
                    </div>

                    <h3 className="h4 mb-1">{project.title}</h3>
                    <p
                      className="small fw-semibold mb-3"
                      style={{ color: "var(--color-forest)" }}
                    >
                      {project.institution}
                    </p>
                    <p style={{ fontSize: "0.94rem" }}>
                      <span className="d-md-inline">{project.summary}</span>
                      <span className="d-inline d-md-none">{project.mobileSummary || project.summary}</span>
                    </p>

                    <div className="mt-auto pt-3 border-top">
                      <p
                        className="small fw-semibold text-uppercase mb-2 d-md-block d-none"
                        style={{
                          color: "var(--ink-muted)",
                          letterSpacing: "0.08em",
                          fontSize: "0.72rem",
                        }}
                      >
                        Documented Outputs
                      </p>
                      <div className="d-md-block d-none">
                        {project.documentedOutputs.slice(0, 2).map((output) => (
                          <div key={output} className={styles.checkItem}>
                            <i className="bi bi-check2" aria-hidden="true" />
                            <span>{output}</span>
                          </div>
                        ))}
                      </div>
                      <div className="d-md-none">
                        <Link
                          to={project.detailPage || "/leadership-projects"}
                          className="small fw-semibold d-inline-flex align-items-center gap-1"
                          style={{ color: "var(--color-emerald-accessible)" }}
                        >
                          <span>View Project Details</span>
                          <i className="bi bi-arrow-right" aria-hidden="true" />
                        </Link>
                      </div>
                    </div>
                  </article>
                </Reveal>
              </div>
            ))}
          </div>
        </div>
      </section>


      {/* 7. Core Areas of Expertise Overview */}
      <section className="section-pad section-subtle border-top border-bottom">
        <div className="container">
          <Reveal>
            <div className="row align-items-end mb-5 g-3">
              <div className="col-lg-8">
                <span className="editorial-eyebrow">
                  Core Advisory &amp; Technical Domains
                </span>
                <h2 className="mb-2">
                  Eight Pillars of Agribusiness Expertise
                </h2>
                <p className="mb-0">
                  Multidisciplinary depth uniting agronomy, environmental
                  management, market systems design, data governance, and
                  commercial agribusiness execution.
                </p>
              </div>
              <div className="col-lg-4 text-lg-end">
                <Link
                  to="/expertise"
                  className="btn-executive btn-executive-primary"
                >
                  <span>Explore All 8 Domains</span>
                  <i className="bi bi-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </Reveal>

              <div className="d-none d-md-block">
          <div className="row g-4">
            {EXPERTISE_DOMAINS.map((domain, idx) => (
              <div key={domain.id} className="col-md-6 col-xl-3">
                <Reveal delay={(idx % 4) * 0.06} className="h-100">
                  <article className="editorial-card d-flex flex-column">
                    <div className="d-flex align-items-center justify-content-between mb-3">
                      <span className="icon-frame" aria-hidden="true">
                        <i className={`bi ${domain.icon}`} />
                      </span>
                      <span className="editorial-index">{domain.index}</span>
                    </div>
                    <h3 className="h5 mb-2">{domain.shortTitle}</h3>
                    <p
                      className="mb-3 flex-grow-1"
                      style={{ fontSize: "0.9rem", lineHeight: 1.65 }}
                    >
                      {domain.summary}
                    </p>
                    <Link
                      to={`/expertise#${domain.id}`}
                      className="small fw-semibold d-inline-flex align-items-center gap-1"
                    >
                      <span>Domain brief</span>
                      <i className="bi bi-arrow-right" aria-hidden="true" />
                    </Link>
                  </article>
                </Reveal>
              </div>
            ))}
          </div>

              </div>

          <div
            className="d-md-none overflow-auto pb-2"
            style={{
              display: "flex",
              gap: "1rem",
              scrollSnapType: "x mandatory",
              scrollbarWidth: "none",
              msOverflowStyle: "none",
            }}
          >
            {EXPERTISE_DOMAINS.map((domain, idx) => (
              <div
                key={`mobile-${domain.id}`}
                style={{
                  flex: "0 0 85%",
                  maxWidth: "320px",
                  scrollSnapAlign: "start",
                }}
              >
                <Reveal delay={(idx % 4) * 0.06} className="h-100">
                  <article className="editorial-card d-flex flex-column h-100">
                    <div className="d-flex align-items-center justify-content-between mb-3">
                      <span className="icon-frame" aria-hidden="true">
                        <i className={`bi ${domain.icon}`} />
                      </span>
                      <span className="editorial-index">{domain.index}</span>
                    </div>
                    <h3 className="h5 mb-2">{domain.shortTitle}</h3>
                    <p
                      className="mb-3 flex-grow-1"
                      style={{ fontSize: "0.9rem", lineHeight: 1.65 }}
                    >
                      {domain.summary}
                    </p>
                    <Link
                      to={`/expertise#${domain.id}`}
                      className="small fw-semibold d-inline-flex align-items-center gap-1"
                    >
                      <span>Domain brief</span>
                      <i className="bi bi-arrow-right" aria-hidden="true" />
                    </Link>
                  </article>
                </Reveal>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Featured Publications & Broadcast Media Highlights */}
      <section className="section-pad border-top">
        <div className="container">
          <div className="row g-3">
            {/* Left: Featured Publications */}
            <div className="col-lg-6">
              <Reveal>
                <span className="editorial-eyebrow">
                  Research &amp; Thought Leadership
                </span>
                <h2 className="h3 mb-4">Featured Publications &amp; Briefs</h2>
              </Reveal>

              <div className="d-flex flex-column gap-3">
                {PUBLICATIONS.slice(0, 3).map((pub, idx) => (
                  <Reveal key={pub.id} delay={idx * 0.06}>
                    <article className="editorial-card">
                      <div className="row g-0">
                        {pub.coverImage && (
                          <div className="col-4">
                            <div
                              style={{
                                aspectRatio: "3/4",
                                backgroundColor: "var(--bg-subtle)",
                              }}
                            >
                              <img
                                src={pub.coverImage}
                                alt={pub.coverImageAlt || pub.title}
                                className="w-100 h-100 object-fit-cover"
                                loading="lazy"
                              />
                            </div>
                          </div>
                        )}
                        <div className={pub.coverImage ? "col-8" : "col-12"}>
                          <div className="p-3 h-100 d-flex flex-column">
                            <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-2">
                              <span className="editorial-badge">{pub.category}</span>
                              <span
                                className="small"
                                style={{ color: "var(--ink-muted)" }}
                              >
                                {pub.date}
                              </span>
                            </div>
                            <h3 className="h5 mb-2">{pub.title}</h3>
                            <p
                              className="small mb-2"
                              style={{
                                color: "var(--color-forest)",
                                fontWeight: 500,
                              }}
                            >
                              {pub.platform}
                            </p>
                            <p className="mb-0 small" style={{ fontSize: "0.85rem" }}>
                              <span className="d-md-inline">{pub.summary}</span>
                              <span className="d-inline d-md-none">{pub.mobileSummary || pub.summary}</span>
                            </p>
                            <div className="mt-auto pt-2">
                              {pub.externalUrl && (
                                <a
                                  href={pub.externalUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="small fw-semibold d-inline-flex align-items-center gap-1"
                                  style={{ color: "var(--color-emerald-accessible)" }}
                                >
                                  <span>View source</span>
                                  <i className="bi bi-box-arrow-up-right small" aria-hidden="true" />
                                </a>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    </article>
                  </Reveal>
                ))}
              </div>

              <div className="mt-4">
                <Link
                  to="/publications"
                  className="btn-executive btn-executive-outline"
                >
                  <span>View All Publications ({PUBLICATIONS.length})</span>
                  <i className="bi bi-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>

            {/* Right: Broadcast Media & Forums */}
            <div className="col-lg-6">
              <Reveal>
                <span className="editorial-eyebrow">
                  Policy Commentary &amp; Speaking
                </span>
                <h2 className="h3 mb-4">
                  Selected Broadcast Media &amp; Forums
                </h2>
              </Reveal>

              <div className="d-flex flex-column gap-3">
                {PUBLIC_MEDIA_APPEARANCES.slice(0, 3).map((item, idx) => (
                  <Reveal key={item.id} delay={idx * 0.06}>
                    <article className="editorial-card">
                      <div className="row g-0">
                        {item.thumbnail && (
                          <div className="col-4">
                            <div
                              style={{
                                aspectRatio: "16/9",
                                backgroundColor: "var(--bg-subtle)",
                              }}
                            >
                              <img
                                src={item.thumbnail}
                                alt={item.thumbnailAlt || item.title}
                                className="w-100 h-100 object-fit-cover"
                                loading="lazy"
                              />
                            </div>
                          </div>
                        )}
                        <div className={item.thumbnail ? "col-8" : "col-12"}>
                          <div className="p-3 h-100 d-flex flex-column">
                            <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-2">
                              <div className="d-flex align-items-center gap-2">
                                {item.outletLogo && (
                                  <img
                                    src={item.outletLogo}
                                    alt={`${item.outlet} logo`}
                                    style={{ height: "20px", width: "auto" }}
                                    loading="lazy"
                                  />
                                )}
                                <span className="editorial-badge">
                                  <i className="bi bi-broadcast" aria-hidden="true" />
                                  {item.outlet}
                                </span>
                              </div>
                              <span
                                className="small"
                                style={{ color: "var(--ink-muted)" }}
                              >
                                {item.date}
                              </span>
                            </div>
                            <h3 className="h5 mb-2">{item.title}</h3>
                            <p className="mb-2 small" style={{ fontSize: "0.85rem" }}>
                              <span className="d-md-inline">{item.summary}</span>
                              <span className="d-inline d-md-none">{item.mobileSummary || item.summary}</span>
                            </p>
                            <div className="mt-auto pt-2">
                              {item.externalUrl && (
                                <a
                                  href={item.externalUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="small fw-semibold d-inline-flex align-items-center gap-1"
                                  style={{ color: "var(--color-emerald-accessible)" }}
                                >
                                  <span>Watch/Read</span>
                                  <i className="bi bi-box-arrow-up-right small" aria-hidden="true" />
                                </a>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    </article>
                  </Reveal>
                ))}
              </div>

              <div className="mt-4">
                <Link
                  to="/media-recognition"
                  className="btn-executive btn-executive-outline"
                >
                  <span>Media, Awards &amp; Speaking</span>
                  <i className="bi bi-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 9. Verified Institutional Collaboration Ecosystem */}
      <section className="section-pad-sm section-subtle border-top">
        <div className="container">
          <Reveal>
            <div className="text-center mb-4">
              <span className="editorial-eyebrow">Institutional Ecosystem</span>
              <h2 className="h3 mb-2">
                Selected Organisations, Development Partners &amp; Advisory
                Clients
              </h2>
              <p
                className="mx-auto mb-0"
                style={{ maxWidth: "680px", fontSize: "0.95rem" }}
              >
                Documented collaborations across multilateral institutions,
                bilateral cooperation agencies, academic anchors, and commercial
                agribusiness leaders through NADIH, JMSF Agribusiness, GEMS4,
                and GIZ engagements.
              </p>
            </div>

            <div className="d-md-flex flex-wrap justify-content-center gap-3 gap-md-4 mt-4 d-none">
              {INSTITUTIONAL_COLLABORATIONS.map((org) => (
                <div
                  key={org.name}
                  className="d-flex align-items-center justify-content-center"
                  style={{
                    width: "140px",
                    height: "70px",
                    backgroundColor: "var(--bg-surface)",
                    borderRadius: "var(--radius-sm)",
                    padding: "12px",
                  }}
                >
                  {org.logo ? (
                    <img
                      src={org.logo}
                      alt={org.logoAlt}
                      style={{
                        maxWidth: "100%",
                        maxHeight: "100%",
                        objectFit: "contain",
                      }}
                      loading="lazy"
                    />
                  ) : (
                    <span
                      className="small text-center"
                      style={{
                        fontSize: "0.75rem",
                        color: "var(--ink-muted)",
                        lineHeight: 1.3,
                      }}
                    >
                      {org.name}
                    </span>
                  )}
                </div>
              ))}
            </div>
            <div
              className="d-md-none overflow-auto mt-4"
              style={{
                display: "flex",
                gap: "12px",
                padding: "8px 0",
                scrollbarWidth: "none",
                msOverflowStyle: "none",
              }}
            >
              {INSTITUTIONAL_COLLABORATIONS.map((org) => (
                <div
                  key={org.name}
                  className="d-flex align-items-center justify-content-center flex-shrink-0"
                  style={{
                    width: "120px",
                    height: "60px",
                    backgroundColor: "var(--bg-surface)",
                    borderRadius: "var(--radius-sm)",
                    padding: "10px",
                  }}
                >
                  {org.logo ? (
                    <img
                      src={org.logo}
                      alt={org.logoAlt}
                      style={{
                        maxWidth: "100%",
                        maxHeight: "100%",
                        objectFit: "contain",
                      }}
                      loading="lazy"
                    />
                  ) : (
                    <span
                      className="small text-center"
                      style={{
                        fontSize: "0.7rem",
                        color: "var(--ink-muted)",
                        lineHeight: 1.2,
                      }}
                    >
                      {org.name}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* 10. Executive Call to Action */}
      <ExecutiveCtaBand />

      {/* Full-Screen Accessible Lightbox Modal */}
      <LightboxModal
        images={projectLightboxImages}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onSelectIndex={setLightboxIndex}
      />
    </div>
  );
}
