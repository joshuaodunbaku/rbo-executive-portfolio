import { useState } from "react";
import { Link } from "react-router-dom";
import { SeoHead } from "../components/SeoHead";
import { Reveal } from "../components/Reveal";
import { ExecutiveCtaBand } from "../components/ExecutiveCtaBand";
import { LightboxModal } from "../components/LightboxGallery";
import {
  CURRENT_APPOINTMENTS,
  FLAGSHIP_PROJECTS,
  INSTITUTIONAL_COLLABORATIONS,
  LIGHTBOX_GALLERY,
  PREVIOUS_APPOINTMENTS,
} from "../data/executiveData";

const PROJECT_CATEGORIES = [
  "All",
  "Data & Policy",
  "Value Chains & Post-Harvest",
  "Horticulture & CEA",
  "Smallholder Livelihoods",
];

/**
 * LeadershipProjectsPage – Showcases current executive appointments, previous
 * institutional roles, filterable flagship projects with documented evidence,
 * visual field archive with full-screen lightbox, and partner collaborations.
 */
export function LeadershipProjectsPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const filteredProjects =
    selectedCategory === "All"
      ? FLAGSHIP_PROJECTS
      : FLAGSHIP_PROJECTS.filter((p) => p.category === selectedCategory);

  const openImageInLightbox = (src) => {
    const idx = LIGHTBOX_GALLERY.findIndex((g) => g.src === src);
    setLightboxIndex(idx >= 0 ? idx : 0);
  };

  return (
    <>
      <SeoHead
        title="Leadership & Flagship Projects"
        description="Executive appointments at NADIH (Lagos Business School), JMSF Agribusiness Nigeria Ltd, and Greenport Nigeria Project, alongside prior DFID GEMS4 & GIZ roles and verified flagship agricultural programmes."
        path="/leadership-projects"
      />

      {/* Page Header Band */}
      <section className="page-hero-band">
        <div className="container">
          <nav className="breadcrumb-editorial" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <i className="bi bi-chevron-right small" aria-hidden="true" />
            <span aria-current="page">Leadership &amp; Projects</span>
          </nav>
          <span className="editorial-eyebrow editorial-eyebrow-light">
            Mandates, Execution &amp; Verified Evidence
          </span>
          <h1 className="mb-3" style={{ maxWidth: "820px" }}>
            Executive Appointments, Flagship Programmes &amp; Institutional
            Partnerships
          </h1>
          <p
            className="mb-0"
            style={{ maxWidth: "720px", fontSize: "1.06rem" }}
          >
            Documented leadership across agricultural data hubs, market-systems
            reform, post-harvest transformation, protected horticulture, and
            multi-agency rural enterprise programmes.
          </p>
        </div>
      </section>

      {/* Current Executive Appointments */}
      <section className="section-pad section-surface">
        <div className="container">
          <Reveal>
            <div className="mb-5" style={{ maxWidth: "740px" }}>
              <span className="editorial-eyebrow">
                Active Governance &amp; Executive Direction
              </span>
              <h2 className="mb-2">Current Executive Appointments</h2>
              <p className="mb-0">
                Directing institutional strategy, technical delivery, and
                stakeholder alignment across three complementary agribusiness
                platforms.
              </p>
            </div>
          </Reveal>

          <div className="d-flex flex-column gap-3">
            {CURRENT_APPOINTMENTS.map((role, idx) => {
              const detailHash = {
                nadih: "proj-nadih",
                jmsf: "proj-edo-poultry",
                greenport: "proj-greenport-cea",
              }[role.id];
              return (
                <Reveal key={role.id} delay={idx * 0.06}>
                  <article className="editorial-card-static">
                    <div className="row g-3 align-items-center">
                      <div className="col-lg-4">
                        <div className="d-flex align-items-center gap-3">
                          <span className="icon-frame" aria-hidden="true">
                            <i className={`bi ${role.icon}`} />
                          </span>
                          <div>
                            <p
                              className="small fw-semibold text-uppercase mb-1"
                              style={{
                                color: "var(--color-emerald-accessible)",
                                letterSpacing: "0.07em",
                              }}
                            >
                              {role.role}
                            </p>
                            <h3 className="h5 mb-0">{role.organisation}</h3>
                          </div>
                        </div>
                      </div>
                      <div className="col-lg-5">
                        <p
                          className="small mb-2"
                          style={{ color: "var(--ink-muted)" }}
                        >
                          <i
                            className="bi bi-geo-alt me-1"
                            aria-hidden="true"
                          />
                          {role.location || role.anchor}
                        </p>
                        <div className="d-flex flex-wrap gap-2">
                          {role.focusAreas.map((tag) => (
                            <span
                              key={tag}
                              className="small px-2 py-1 rounded"
                              style={{
                                backgroundColor: "var(--bg-subtle)",
                                color: "var(--ink-primary)",
                                fontSize: "0.76rem",
                                fontWeight: 500,
                              }}
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                      <div className="col-lg-3 text-lg-end">
                        <span className="editorial-badge d-inline-block mb-2">
                          {role.period}
                        </span>
                        <div>
                          <a
                            href={`#${detailHash}`}
                            className="small fw-semibold"
                            style={{ color: "var(--color-emerald-accessible)" }}
                          >
                            View project evidence
                            <i
                              className="bi bi-arrow-down ms-1"
                              aria-hidden="true"
                            />
                          </a>
                        </div>
                      </div>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Previous Senior Appointments */}
      <section className="section-pad border-top">
        <div className="container">
          <Reveal>
            <div className="mb-5" style={{ maxWidth: "740px" }}>
              <span className="editorial-eyebrow">
                International Development Foundation
              </span>
              <h2 className="mb-2">
                Previous Senior Roles &amp; Programme Appointments
              </h2>
              <p className="mb-0">
                A decade of progressive technical and management leadership
                within UK DFID (GEMS4) and German International Cooperation (GTZ
                / GIZ) programmes in Nigeria.
              </p>
            </div>
          </Reveal>

          <div className="row g-4">
            {PREVIOUS_APPOINTMENTS.map((role, idx) => (
              <div key={role.id} className="col-md-6 col-xl-3">
                <Reveal delay={idx * 0.08} className="h-100">
                  <article className="editorial-card d-flex flex-column">
                    <div className="d-flex align-items-center justify-content-between mb-3">
                      <span className="icon-frame" aria-hidden="true">
                        <i className={`bi ${role.icon}`} />
                      </span>
                      <span className="editorial-badge">{role.period}</span>
                    </div>
                    <p
                      className="small fw-semibold text-uppercase mb-1"
                      style={{
                        color: "var(--color-emerald-accessible)",
                        letterSpacing: "0.07em",
                      }}
                    >
                      {role.role}
                    </p>
                    <h3 className="h5 mb-2">{role.organisation}</h3>
                    <p className="small mb-3">{role.summary}</p>
                    <ul className="list-unstyled mb-0 mt-auto pt-3 border-top d-flex flex-column gap-2">
                      {role.responsibilities.map((resp) => (
                        <li
                          key={resp}
                          className="d-flex align-items-start gap-2 small"
                        >
                          <i
                            className="bi bi-check2 mt-1"
                            style={{
                              color: "var(--color-emerald-accessible)",
                              flexShrink: 0,
                            }}
                            aria-hidden="true"
                          />
                          <span>{resp}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                </Reveal>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Flagship Projects & Documented Outputs (Interactive Filter) */}
      <section className="section-pad section-surface border-top border-bottom">
        <div className="container">
          <Reveal>
            <div className="row align-items-end g-3 mb-4">
              <div className="col-lg-7">
                <span className="editorial-eyebrow">
                  Verified Project Portfolio
                </span>
                <h2 className="mb-2">
                  Selected Flagship Projects &amp; Documented Outputs
                </h2>
                <p className="mb-0">
                  Filter by thematic area to examine verified project evidence,
                  institutional partners, and documented contributions.
                </p>
              </div>
            </div>

            <div
              className="d-flex flex-wrap gap-2 mb-5"
              role="group"
              aria-label="Filter projects by sector category"
            >
              {PROJECT_CATEGORIES.map((category) => (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`filter-pill ${
                    selectedCategory === category ? "active" : ""
                  }`}
                  aria-pressed={selectedCategory === category}
                >
                  {category}
                </button>
              ))}
            </div>
          </Reveal>

          <div className="d-flex flex-column gap-4">
            {filteredProjects.map((project) => (
              <Reveal key={project.id} delay={0.04}>
                <article
                  id={project.id}
                  className="editorial-card-static"
                  style={{ scrollMarginTop: "110px" }}
                >
                  <div className="row g-4 align-items-center">
                    <div className="col-lg-5">
                      <div
                        className="media-frame media-frame-interactive"
                        style={{ aspectRatio: "16 / 10.5" }}
                        role="button"
                        tabIndex={0}
                        onClick={() => openImageInLightbox(project.image)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" || e.key === " ") {
                            e.preventDefault();
                            openImageInLightbox(project.image);
                          }
                        }}
                        aria-label={`Inspect ${project.title} image in lightbox`}
                      >
                        <img src={project.image} alt={project.imageAlt} />
                        <span className="media-zoom-hint" aria-hidden="true">
                          <i className="bi bi-arrows-fullscreen" />
                        </span>
                      </div>
                    </div>

                    <div className="col-lg-7">
                      <div className="d-flex flex-wrap align-items-center gap-2 mb-2">
                        <span className="editorial-badge">
                          {project.category}
                        </span>
                        <span
                          className="small"
                          style={{ color: "var(--ink-muted)" }}
                        >
                          <i
                            className="bi bi-calendar3 me-1"
                            aria-hidden="true"
                          />
                          {project.period}
                        </span>
                        <span
                          className="small"
                          style={{ color: "var(--ink-muted)" }}
                        >
                          <i
                            className="bi bi-geo-alt me-1"
                            aria-hidden="true"
                          />
                          {project.location}
                        </span>
                      </div>

                      <h3 className="h3 mb-1">{project.title}</h3>
                      <p
                        className="small fw-semibold mb-3"
                        style={{ color: "var(--color-forest)" }}
                      >
                        {project.institution}
                      </p>
                      <p className="mb-3">{project.summary}</p>

                      <h4
                        className="small fw-semibold text-uppercase mb-2"
                        style={{
                          color: "var(--color-forest)",
                          letterSpacing: "0.08em",
                        }}
                      >
                        Documented Outputs &amp; Evidence
                      </h4>
                      <ul className="list-unstyled mb-3 d-flex flex-column gap-2">
                        {project.documentedOutputs.map((out) => (
                          <li
                            key={out}
                            className="d-flex align-items-start gap-2 small"
                          >
                            <i
                              className="bi bi-check2-circle mt-1"
                              style={{
                                color: "var(--color-emerald-accessible)",
                                flexShrink: 0,
                              }}
                              aria-hidden="true"
                            />
                            <span>{out}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="d-flex flex-wrap align-items-center gap-2 pt-3 border-top">
                        <span
                          className="small fw-semibold me-1"
                          style={{ color: "var(--ink-muted)" }}
                        >
                          Key Stakeholders:
                        </span>
                        {project.partners.map((partner) => (
                          <span
                            key={partner}
                            className="small px-2 py-1 rounded"
                            style={{
                              backgroundColor: "var(--bg-subtle)",
                              color: "var(--ink-primary)",
                              fontSize: "0.78rem",
                            }}
                          >
                            {partner}
                          </span>
                        ))}
                      </div>

                      <div className="d-flex flex-wrap align-items-center gap-3 pt-3 mt-3 border-top">
                        <Link
                          to={`/gallery?project=${project.id}`}
                          className="small fw-semibold"
                          style={{ color: "var(--color-emerald-accessible)" }}
                        >
                          <i
                            className="bi bi-images me-1"
                            aria-hidden="true"
                          />
                          View project photos in gallery
                        </Link>
                        {project.detailPage && (
                          <Link
                            to={project.detailPage}
                            className="small fw-semibold"
                            style={{ color: "var(--color-emerald-accessible)" }}
                          >
                            <i
                              className="bi bi-journal-text me-1"
                              aria-hidden="true"
                            />
                            Project documentation
                          </Link>
                        )}
                      </div>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Visual Project Archive — consolidated on the Gallery page */}
      <section className="section-pad-sm section-surface border-top">
        <div className="container">
          <Reveal>
            <div className="d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-3">
              <div style={{ maxWidth: "640px" }}>
                <span className="editorial-eyebrow">Visual Project Archive</span>
                <h2 className="h4 mb-2">
                  Field Documentation &amp; Executive Gallery
                </h2>
                <p className="mb-0 small" style={{ color: "var(--ink-muted)" }}>
                  The full photographic record — project evidence, media
                  appearances, awards and certificates — is consolidated in the
                  dedicated visual archive with search, filtering and
                  lightbox.
                </p>
              </div>
              <Link
                to="/gallery"
                className="btn-executive btn-executive-primary flex-shrink-0"
              >
                <i className="bi bi-images" aria-hidden="true" />
                <span>Browse Visual Archive</span>
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Institutional Collaborations Matrix */}
      <section className="section-pad-sm section-subtle border-top">
        <div className="container">
          <Reveal>
            <div className="mb-4" style={{ maxWidth: "740px" }}>
              <span className="editorial-eyebrow">
                Verified Institutional Ecosystem
              </span>
              <h2 className="h3 mb-2">
                Partners, Development Agencies &amp; Advisory Clients
              </h2>
              <p className="mb-0" style={{ fontSize: "0.95rem" }}>
                Institutions engaged across Richard Ogundele's leadership of
                NADIH, JMSF Agribusiness Nigeria Limited, Greenport Nigeria,
                DFID GEMS4, and GIZ mandates.
              </p>
            </div>
            <div className="d-flex flex-wrap justify-content-center gap-3 gap-md-4">
              {INSTITUTIONAL_COLLABORATIONS.map((org) => (
                <div
                  key={org.name}
                  className="d-flex flex-column align-items-center"
                  style={{ width: "150px" }}
                >
                  <div
                    className="d-flex align-items-center justify-content-center w-100"
                    style={{
                      height: "72px",
                      backgroundColor: "#ffffff",
                      border: "1px solid var(--border-subtle)",
                      borderRadius: "var(--radius-sm)",
                      padding: "10px",
                    }}
                  >
                    {org.logo ? (
                      <img
                        src={org.logo}
                        alt={org.logoAlt || org.name}
                        style={{
                          maxWidth: "100%",
                          maxHeight: "100%",
                          objectFit: "contain",
                        }}
                        loading="lazy"
                        onError={(e) => {
                          e.currentTarget.style.display = "none";
                        }}
                      />
                    ) : (
                      <span
                        className="small text-center fw-semibold"
                        style={{
                          fontSize: "0.72rem",
                          color: "var(--ink-primary)",
                          lineHeight: 1.3,
                        }}
                      >
                        {org.name}
                      </span>
                    )}
                  </div>
                  <span
                    className="small text-center mt-2"
                    style={{
                      fontSize: "0.72rem",
                      color: "var(--ink-muted)",
                      lineHeight: 1.3,
                    }}
                  >
                    {org.name}
                  </span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <ExecutiveCtaBand
        eyebrow="Strategic Partnerships"
        heading="Explore Institutional Co-Design or Programme Technical Direction"
        description="Connect to discuss collaborative research, value chain interventions, agricultural data governance, or agribusiness investment partnerships."
      />

      <LightboxModal
        images={LIGHTBOX_GALLERY}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onSelectIndex={setLightboxIndex}
      />
    </>
  );
}
