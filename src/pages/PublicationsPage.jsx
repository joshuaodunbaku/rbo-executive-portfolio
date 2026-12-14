import { useState } from "react";
import { Link } from "react-router-dom";
import { SeoHead } from "../components/SeoHead";
import { Reveal } from "../components/Reveal";
import { ExecutiveCtaBand } from "../components/ExecutiveCtaBand";
import { PUBLICATIONS } from "../data/executiveData";

const CATEGORIES = [
  "All",
  "Research & Sector Reports",
  "Technical Articles",
  "Institutional Forums & Briefs",
];

/**
 * PublicationsPage – Research reports, agricultural sector studies, technical
 * publications, and institutional contributions by Richard Ogundele.
 */
export function PublicationsPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [expandedId, setExpandedId] = useState(PUBLICATIONS[0].id);

  const filteredPublications = PUBLICATIONS.filter((pub) => {
    const matchesCategory =
      selectedCategory === "All" || pub.category === selectedCategory;
    const normalizedQuery = searchQuery.trim().toLowerCase();
    const matchesQuery =
      !normalizedQuery ||
      pub.title.toLowerCase().includes(normalizedQuery) ||
      pub.summary.toLowerCase().includes(normalizedQuery) ||
      pub.platform.toLowerCase().includes(normalizedQuery);
    return matchesCategory && matchesQuery;
  });

  const featuredBrief = PUBLICATIONS[0];

  return (
    <>
      <SeoHead
        title="Insights & Publications"
        description="Verified research reports, agricultural sector studies, technical articles, and institutional briefs by Richard Ogundele on rice cluster mapping, post-harvest reform, smallholder livelihoods, and agricultural data infrastructure."
        path="/publications"
      />

      {/* Page Header Band */}
      <section className="page-hero-band">
        <div className="container">
          <nav className="breadcrumb-editorial" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <i className="bi bi-chevron-right small" aria-hidden="true" />
            <span aria-current="page">Insights &amp; Publications</span>
          </nav>
          <span className="editorial-eyebrow editorial-eyebrow-light">
            Evidence-Based Thought Leadership
          </span>
          <h1 className="mb-3" style={{ maxWidth: "820px" }}>
            Research Reports, Technical Publications &amp; Sector Perspectives
          </h1>
          <p
            className="mb-0"
            style={{ maxWidth: "710px", fontSize: "1.06rem" }}
          >
            Documented field analyses, agricultural data briefs, commodity
            cluster intelligence, and market-systems insights informing
            policymakers, investors, and agribusiness leaders.
          </p>
        </div>
      </section>

      {/* Featured Institutional Contribution Spotlight */}
      <section className="section-pad-sm section-surface border-bottom">
        <div className="container">
          <Reveal>
            <div
              className="editorial-card-static p-4 p-lg-5"
              style={{
                background:
                  "linear-gradient(135deg, var(--color-emerald-soft) 0%, #ffffff 70%)",
                borderLeft: "4px solid var(--color-forest)",
              }}
            >
              <div className="row g-4 align-items-center">
                <div className="col-lg-8">
                  <div className="d-flex flex-wrap align-items-center gap-2 mb-2">
                    <span className="editorial-badge">
                      Featured Institutional Brief · {featuredBrief.date}
                    </span>
                  </div>
                  <h2 className="h3 mb-2">{featuredBrief.title}</h2>
                  <p
                    className="small fw-semibold mb-3"
                    style={{ color: "var(--color-forest)" }}
                  >
                    {featuredBrief.platform}
                  </p>
                  <p className="mb-3">{featuredBrief.summary}</p>
                  <div className="d-flex flex-wrap gap-3">
                    {featuredBrief.externalUrl && (
                      <a
                        href={featuredBrief.externalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-executive btn-executive-primary"
                      >
                        <span>Read LBS Forum Summary</span>
                        <i
                          className="bi bi-box-arrow-up-right"
                          aria-hidden="true"
                        />
                      </a>
                    )}
                    <Link
                      to="/contact"
                      className="btn-executive btn-executive-outline"
                    >
                      <span>Request Research Collaboration</span>
                    </Link>
                  </div>
                </div>
                <div className="col-lg-4">
                  <div className="media-frame" style={{ aspectRatio: "4 / 3" }}>
                    <img
                      src="/images/project-data-intelligence.jpg"
                      alt="Geospatial agricultural crop intelligence map and executive policy reports"
                    />
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Filter & Search Archive */}
      <section className="section-pad">
        <div className="container">
          <Reveal>
            <div className="row g-3 align-items-center justify-content-between mb-4">
              <div className="col-lg-8">
                <div
                  className="d-flex flex-wrap gap-2"
                  role="group"
                  aria-label="Filter publications by type"
                >
                  {CATEGORIES.map((category) => (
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
              </div>
              <div className="col-lg-4">
                <label htmlFor="pub-search" className="visually-hidden">
                  Search publications by keyword
                </label>
                <div className="position-relative">
                  <input
                    id="pub-search"
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search reports, crops, policy topics..."
                    className="form-control form-control-executive ps-5"
                  />
                  <i
                    className="bi bi-search position-absolute top-50 start-0 translate-middle-y ms-3"
                    style={{ color: "var(--ink-muted)" }}
                    aria-hidden="true"
                  />
                </div>
              </div>
            </div>
          </Reveal>

          {filteredPublications.length === 0 ? (
            <div className="editorial-card-static text-center py-5">
              <i
                className="bi bi-journal-x fs-2 d-block mb-2"
                style={{ color: "var(--ink-muted)" }}
                aria-hidden="true"
              />
              <h3 className="h5 mb-2">No matching publications found</h3>
              <p className="small mb-3">
                Try clearing your keyword search or selecting another
                publication category.
              </p>
              <button
                type="button"
                className="btn-executive btn-executive-outline"
                onClick={() => {
                  setSelectedCategory("All");
                  setSearchQuery("");
                }}
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="d-flex flex-column gap-4">
              {filteredPublications.map((pub) => {
                const isExpanded = expandedId === pub.id;
                return (
                  <Reveal key={pub.id} delay={0.03}>
                    <article className="editorial-card-static">
                      <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-2">
                        <span className="editorial-badge">{pub.category}</span>
                        <span
                          className="small fw-semibold"
                          style={{ color: "var(--ink-muted)" }}
                        >
                          <i
                            className="bi bi-calendar3 me-1"
                            aria-hidden="true"
                          />
                          {pub.date}
                        </span>
                      </div>

                      <h3 className="h4 mb-1">{pub.title}</h3>
                      <p
                        className="small fw-semibold mb-3"
                        style={{ color: "var(--color-forest)" }}
                      >
                        <i
                          className="bi bi-journal-text me-1"
                          aria-hidden="true"
                        />
                        {pub.platform}
                      </p>

                      <p className="mb-3">{pub.summary}</p>

                      {isExpanded && (
                        <div
                          className="p-4 rounded-3 mb-3"
                          style={{
                            backgroundColor: "var(--bg-canvas)",
                            border: "1px solid var(--border-subtle)",
                          }}
                        >
                          <h4
                            className="small fw-semibold text-uppercase mb-2"
                            style={{
                              color: "var(--color-forest)",
                              letterSpacing: "0.08em",
                            }}
                          >
                            Key Documented Findings &amp; Insights
                          </h4>
                          <ul className="list-unstyled mb-0 d-flex flex-column gap-2">
                            {pub.keyTakeaways.map((point) => (
                              <li
                                key={point}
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
                                <span>{point}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      <div className="d-flex flex-wrap align-items-center justify-content-between gap-3 pt-2 border-top">
                        <button
                          type="button"
                          onClick={() =>
                            setExpandedId(isExpanded ? null : pub.id)
                          }
                          className="btn btn-link p-0 text-decoration-none fw-semibold small d-inline-flex align-items-center gap-1"
                          style={{ color: "var(--color-forest)" }}
                          aria-expanded={isExpanded}
                        >
                          <span>
                            {isExpanded
                              ? "Hide Key Findings"
                              : "Read Key Findings & Executive Summary"}
                          </span>
                          <i
                            className={`bi ${
                              isExpanded ? "bi-chevron-up" : "bi-chevron-down"
                            }`}
                            aria-hidden="true"
                          />
                        </button>

                        {pub.externalUrl && (
                          <a
                            href={pub.externalUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="small fw-semibold d-inline-flex align-items-center gap-1"
                          >
                            <span>External Reference</span>
                            <i
                              className="bi bi-box-arrow-up-right"
                              aria-hidden="true"
                            />
                          </a>
                        )}
                      </div>
                    </article>
                  </Reveal>
                );
              })}
            </div>
          )}
        </div>
      </section>

      <section className="section-pad-sm section-surface border-top">
        <div className="container">
          <Reveal>
            <div className="d-flex flex-wrap align-items-center justify-content-between gap-3">
              <p className="mb-0 small" style={{ color: "var(--ink-muted)" }}>
                See the visual evidence behind these publications in the
                project photo archive.
              </p>
              <Link
                to="/gallery?section=publications"
                className="btn-executive btn-executive-outline"
              >
                <i className="bi bi-images" aria-hidden="true" />
                <span>Open Publications Gallery</span>
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <ExecutiveCtaBand
        eyebrow="Research & Policy Briefings"
        heading="Commission Sector Diagnostics or Institutional Research Collaborations"
        description="Inquire about agricultural value chain studies, data governance frameworks, or co-authored institutional policy papers."
      />
    </>
  );
}
