import { useState } from "react";
import { Link } from "react-router-dom";
import { SeoHead } from "../components/SeoHead";
import { Reveal } from "../components/Reveal";
import { ExecutiveCtaBand } from "../components/ExecutiveCtaBand";
import { LightboxModal } from "../components/LightboxGallery";
import {
  HONOURS_AWARDS,
  LIGHTBOX_GALLERY,
  MEDIA_APPEARANCES,
} from "../data/executiveData";

const MEDIA_FILTERS = [
  "All",
  "Broadcast Interview",
  "Institutional Forum",
  "Industry Summit",
  "Media Feature",
  "Video Feature",
];

/**
 * VideoFacade – Click-to-load YouTube embed. Shows the official video
 * thumbnail until the visitor chooses to play, keeping the page light.
 */
function VideoFacade({ embedUrl, thumbnail, thumbnailAlt, title }) {
  const [playing, setPlaying] = useState(false);
  const videoId = embedUrl?.split("/").pop();

  if (playing && videoId) {
    return (
      <div
        className="media-frame"
        style={{ aspectRatio: "16 / 9", borderRadius: 0 }}
      >
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          loading="lazy"
          style={{ width: "100%", height: "100%", border: 0, display: "block" }}
        />
      </div>
    );
  }

  return (
    <button
      type="button"
      className="media-frame media-frame-interactive w-100"
      style={{ aspectRatio: "16 / 9", borderRadius: 0, border: 0, padding: 0 }}
      onClick={() => setPlaying(true)}
      aria-label={`Play video: ${title}`}
    >
      {thumbnail && (
        <img src={thumbnail} alt={thumbnailAlt || title} />
      )}
      <span
        className="d-inline-flex align-items-center justify-content-center rounded-circle"
        style={{
          position: "absolute",
          inset: 0,
          margin: "auto",
          width: "64px",
          height: "64px",
          background: "rgba(0,0,0,0.65)",
          color: "#fff",
          fontSize: "1.4rem",
        }}
        aria-hidden="true"
      >
        <i className="bi bi-play-fill" />
      </span>
      <span className="media-zoom-hint" aria-hidden="true">
        <i className="bi bi-play-circle" />
      </span>
    </button>
  );
}

const SPEAKING_TOPICS = [
  {
    title: "Agricultural Data Infrastructure & Investment Readiness",
    detail:
      "How interoperable data governance platforms like NADIH reduce investor risk and strengthen public-sector food systems planning.",
  },
  {
    title: "Building Resilient Staple Grain Value Chains in West Africa",
    detail:
      "Balancing trade policy, import incentives, domestic milling competitiveness, flood mitigation, and security in key agricultural belts.",
  },
  {
    title: "Solving Post-Harvest Losses Through Market-Led Incentives",
    detail:
      "Lessons from introducing Good Handling Practices (GHP), Returnable Plastic Crates, and formal retail B2B linkages in perishable corridors.",
  },
  {
    title:
      "Controlled Environment Agriculture & Inclusive Enterprise Transformation",
    detail:
      "Modernising domestic horticulture while addressing smallholder land tenure, extension delivery, and women's economic empowerment.",
  },
];

/**
 * MediaRecognitionPage – Verified honours & awards, televised policy interviews
 * (CNBC Africa), speaking engagements, and institutional forum appearances.
 */
export function MediaRecognitionPage() {
  const [selectedType, setSelectedType] = useState("All");
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const filteredAppearances =
    selectedType === "All"
      ? MEDIA_APPEARANCES
      : MEDIA_APPEARANCES.filter((m) => m.type === selectedType);

  const featuredMedia = MEDIA_APPEARANCES.filter((m) => m.featured);
  const [primaryMedia, embedMedia, ...supportingMedia] = featuredMedia;

  const openGalleryBySrc = (src) => {
    const idx = LIGHTBOX_GALLERY.findIndex((g) => g.src === src);
    setLightboxIndex(idx >= 0 ? idx : 0);
  };

  return (
    <>
      <SeoHead
        title="Media, Speaking & Recognition"
        description="Verified honours, CNBC Africa broadcast interviews, Lagos Business School NADIH forum leadership, and Africa Agricultural Extension Summit speaking appearances of Richard Ogundele."
        path="/media-recognition"
      />

      {/* Page Header Band */}
      <section className="page-hero-band">
        <div className="container">
          <nav className="breadcrumb-editorial" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <i className="bi bi-chevron-right small" aria-hidden="true" />
            <span aria-current="page">Media &amp; Recognition</span>
          </nav>
          <span className="editorial-eyebrow editorial-eyebrow-light">
            Public Voice, Broadcast Policy &amp; Honours
          </span>
          <h1 className="mb-3" style={{ maxWidth: "820px" }}>
            Media Commentary, Speaking Engagements &amp; Verified Industry
            Recognition
          </h1>
          <p
            className="mb-0"
            style={{ maxWidth: "710px", fontSize: "1.06rem" }}
          >
            Contributing authoritative, evidence-grounded perspectives on
            Nigerian and African agribusiness across television broadcasts,
            executive forums, and continental agricultural summits.
          </p>
        </div>
      </section>

      {/* Featured Media & Recognition */}
      {featuredMedia.length > 0 && (
        <section className="section-pad section-surface border-bottom">
          <div className="container">
            <Reveal>
              <div className="mb-5" style={{ maxWidth: "720px" }}>
                <span className="editorial-eyebrow">
                  Featured Media &amp; Recognition
                </span>
                <h2 className="mb-2">Selected Evidence</h2>
                <p className="mb-0">
                  The strongest verified broadcasts, press coverage and
                  recognitions from Richard Ogundele's public record.
                </p>
              </div>
            </Reveal>

            <div className="row g-4">
              {/* Primary feature */}
              {primaryMedia && (
                <div className="col-lg-7">
                  <Reveal className="h-100">
                    <article className="editorial-card d-flex flex-column p-0 overflow-hidden h-100">
                      {primaryMedia.thumbnail && (
                        <a
                          href={primaryMedia.externalUrl || "#"}
                          target={
                            primaryMedia.externalUrl ? "_blank" : undefined
                          }
                          rel={
                            primaryMedia.externalUrl
                              ? "noopener noreferrer"
                              : undefined
                          }
                          className="media-frame media-frame-interactive"
                          style={{ aspectRatio: "16 / 9", borderRadius: 0 }}
                          aria-label={`Open original source for ${primaryMedia.title}`}
                        >
                          <img
                            src={primaryMedia.thumbnail}
                            alt={primaryMedia.thumbnailAlt}
                          />
                          <span
                            className="media-zoom-hint"
                            aria-hidden="true"
                          >
                            <i className="bi bi-box-arrow-up-right" />
                          </span>
                        </a>
                      )}
                      <div className="p-4 d-flex flex-column flex-grow-1">
                        <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-3">
                          <span className="editorial-badge">
                            <i
                              className="bi bi-star-fill"
                              aria-hidden="true"
                            />
                            {primaryMedia.type}
                          </span>
                          <span
                            className="small fw-semibold"
                            style={{ color: "var(--ink-muted)" }}
                          >
                            {primaryMedia.date}
                          </span>
                        </div>
                        <div className="d-flex align-items-center gap-3 mb-3">
                          {primaryMedia.outletLogo && (
                            <span
                              className="d-inline-flex align-items-center justify-content-center px-2 py-1 rounded"
                              style={{
                                background: "#fff",
                                border:
                                  "1px solid var(--border-subtle, #e5e0d8)",
                                minHeight: "44px",
                              }}
                            >
                              <img
                                src={primaryMedia.outletLogo}
                                alt={`${primaryMedia.outlet} logo`}
                                style={{
                                  maxHeight: "30px",
                                  maxWidth: "130px",
                                  objectFit: "contain",
                                  filter: primaryMedia.logoInvert
                                    ? "invert(1)"
                                    : "none",
                                }}
                              />
                            </span>
                          )}
                          <p
                            className="small fw-semibold text-uppercase mb-0"
                            style={{
                              color: "var(--color-emerald-accessible)",
                              letterSpacing: "0.08em",
                            }}
                          >
                            {primaryMedia.outlet}
                          </p>
                        </div>
                        <h3 className="h3 mb-3">{primaryMedia.title}</h3>
                        <p className="mb-4">{primaryMedia.summary}</p>
                        <div className="mt-auto">
                          <a
                            href={primaryMedia.externalUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-executive btn-executive-primary"
                          >
                            <span>
                              {primaryMedia.type === "Media Feature"
                                ? "Read Original Article"
                                : "View Original Broadcast"}
                            </span>
                            <i
                              className="bi bi-box-arrow-up-right"
                              aria-hidden="true"
                            />
                          </a>
                        </div>
                      </div>
                    </article>
                  </Reveal>
                </div>
              )}

              {/* Playable embed + supporting features */}
              <div className="col-lg-5 d-flex flex-column gap-4">
                {embedMedia && (
                  <Reveal>
                    <article className="editorial-card p-0 overflow-hidden">
                      <VideoFacade
                        embedUrl={embedMedia.embedUrl}
                        thumbnail={embedMedia.thumbnail}
                        thumbnailAlt={embedMedia.thumbnailAlt}
                        title={embedMedia.title}
                      />
                      <div className="p-3">
                        <span className="small fw-semibold text-uppercase" style={{ color: "var(--color-emerald-accessible)", letterSpacing: "0.08em" }}>
                          {embedMedia.outlet} · {embedMedia.date}
                        </span>
                        <h3 className="h5 mb-1 mt-1">{embedMedia.title}</h3>
                        <a
                          href={embedMedia.externalUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="small fw-semibold"
                          style={{ color: "var(--color-emerald-accessible)" }}
                        >
                          Watch on YouTube
                          <i className="bi bi-box-arrow-up-right ms-1" aria-hidden="true" />
                        </a>
                      </div>
                    </article>
                  </Reveal>
                )}
                {supportingMedia.map((item) => (
                  <Reveal key={item.id} delay={0.05}>
                    <a
                      href={item.externalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="editorial-card-static d-flex align-items-center gap-3 p-3 text-decoration-none"
                    >
                      {item.thumbnail && (
                        <img
                          src={item.thumbnail}
                          alt={item.thumbnailAlt || item.title}
                          style={{
                            width: "96px",
                            height: "64px",
                            objectFit: "cover",
                            borderRadius: "4px",
                            flexShrink: 0,
                          }}
                        />
                      )}
                      <span className="flex-grow-1">
                        <span
                          className="d-block small fw-semibold text-uppercase"
                          style={{
                            color: "var(--color-emerald-accessible)",
                            letterSpacing: "0.06em",
                          }}
                        >
                          {item.outlet} · {item.date}
                        </span>
                        <span
                          className="d-block fw-semibold"
                          style={{ color: "var(--ink)" }}
                        >
                          {item.title}
                        </span>
                      </span>
                      <i
                        className="bi bi-box-arrow-up-right"
                        style={{ color: "var(--ink-muted)" }}
                        aria-hidden="true"
                      />
                    </a>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Verified Honours & Industry Distinctions */}
      <section className="section-pad section-surface border-bottom">
        <div className="container">
          <Reveal>
            <div className="mb-5" style={{ maxWidth: "720px" }}>
              <span className="editorial-eyebrow">
                Verified Awards &amp; Distinctions
              </span>
              <h2 className="mb-2">Industry Recognition</h2>
              <p className="mb-0">
                Formal national recognition conferred for measurable sector
                transformation in Nigeria's horticultural post-harvest supply
                chain.
              </p>
            </div>
          </Reveal>

          <div className="row g-4">
            {HONOURS_AWARDS.map((award, idx) => (
              <div key={award.id} className="col-lg-6">
                <Reveal delay={idx * 0.08} className="h-100">
                  <article
                    className="editorial-card d-flex flex-column"
                    style={{ borderTop: "4px solid var(--color-emerald)" }}
                  >
                    <div className="d-flex align-items-center justify-content-between gap-2 mb-3">
                      <span
                        className="d-inline-flex align-items-center justify-content-center rounded-circle"
                        style={{
                          width: "52px",
                          height: "52px",
                          background: "var(--color-emerald)",
                          color: "#fff",
                          fontSize: "1.3rem",
                        }}
                        aria-hidden="true"
                      >
                        <i className="bi bi-award-fill" />
                      </span>
                      <span className="editorial-badge">{award.date}</span>
                    </div>
                    <h3 className="h3 mb-2">{award.title}</h3>
                    <p
                      className="small fw-semibold mb-3"
                      style={{ color: "var(--color-forest)" }}
                    >
                      {award.issuer}
                    </p>
                    <blockquote
                      className="mb-0 small fst-italic"
                      style={{
                        color: "var(--ink-muted)",
                        borderLeft: "3px solid var(--color-emerald)",
                        paddingLeft: "0.85rem",
                      }}
                    >
                      {award.citation}
                    </blockquote>
                  </article>
                </Reveal>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Broadcast Feature Banner */}
      <section className="section-pad-sm">
        <div className="container">
          <Reveal>
            <div className="editorial-card-static p-4 p-lg-5">
              <div className="row g-4 align-items-center">
                <div className="col-lg-5">
                  <div
                    className="media-frame media-frame-interactive"
                    style={{ aspectRatio: "16 / 10" }}
                    role="button"
                    tabIndex={0}
                    onClick={() =>
                      openGalleryBySrc("/images/media-broadcast-studio.jpg")
                    }
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        openGalleryBySrc("/images/media-broadcast-studio.jpg");
                      }
                    }}
                    aria-label="Inspect broadcast studio imagery in lightbox"
                  >
                    <img
                      src="/images/media-broadcast-studio.jpg"
                      alt="International financial television news broadcast setting for agricultural policy commentary"
                    />
                    <span className="media-zoom-hint" aria-hidden="true">
                      <i className="bi bi-arrows-fullscreen" />
                    </span>
                  </div>
                </div>
                <div className="col-lg-7">
                  <span className="editorial-eyebrow">
                    Policy &amp; Market Commentary
                  </span>
                  <h2 className="h3 mb-3">
                    Regular Economic &amp; Agribusiness Analyst on CNBC Africa
                  </h2>
                  <p>
                    Over multiple broadcast cycles from 2019 through 2025,
                    Richard Ogundele has provided clear, data-backed
                    macroeconomic commentary on CNBC Africa addressing Nigeria's
                    staple grain production outlook, import policy distortions,
                    cross-border smuggling, climate-induced flooding, and
                    agricultural self-sufficiency.
                  </p>
                  <div className="d-flex flex-wrap gap-3">
                    <Link
                      to="/contact"
                      className="btn-executive btn-executive-primary"
                    >
                      <span>Media &amp; Broadcast Enquiries</span>
                      <i className="bi bi-arrow-right" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Filterable Interviews, Institutional Forums & Summits */}
      <section className="section-pad section-surface border-top border-bottom">
        <div className="container">
          <Reveal>
            <div className="mb-4" style={{ maxWidth: "740px" }}>
              <span className="editorial-eyebrow">
                Verified Appearances Archive
              </span>
              <h2 className="mb-2">
                Broadcast Interviews, Institutional Forums &amp; Summits
              </h2>
              <p className="mb-0">
                Documented television broadcasts, Lagos Business School policy
                forums, and continental speaking appearances.
              </p>
            </div>

            <div
              className="d-flex flex-wrap gap-2 mb-5"
              role="group"
              aria-label="Filter media appearances by format"
            >
              {MEDIA_FILTERS.map((type) => (
                <button
                  key={type}
                  type="button"
                  onClick={() => setSelectedType(type)}
                  className={`filter-pill ${selectedType === type ? "active" : ""}`}
                  aria-pressed={selectedType === type}
                >
                  {type}
                </button>
              ))}
            </div>
          </Reveal>

          <div className="row g-4">
            {filteredAppearances.map((item, idx) => (
              <div key={item.id} className="col-lg-6">
                <Reveal delay={(idx % 2) * 0.06} className="h-100">
                  <article className="editorial-card d-flex flex-column p-0 overflow-hidden">
                    {item.embedUrl ? (
                      <VideoFacade
                        embedUrl={item.embedUrl}
                        thumbnail={item.thumbnail}
                        thumbnailAlt={item.thumbnailAlt}
                        title={item.title}
                      />
                    ) : (
                      item.thumbnail && (
                        <a
                          href={item.externalUrl || "#"}
                          target={item.externalUrl ? "_blank" : undefined}
                          rel={
                            item.externalUrl ? "noopener noreferrer" : undefined
                          }
                          className="media-frame media-frame-interactive"
                          style={{ aspectRatio: "16 / 9", borderRadius: 0 }}
                          aria-label={`Open original source for ${item.title}`}
                        >
                          <img src={item.thumbnail} alt={item.thumbnailAlt} />
                          <span className="media-zoom-hint" aria-hidden="true">
                            <i className="bi bi-box-arrow-up-right" />
                          </span>
                        </a>
                      )
                    )}
                    <div className="p-4 d-flex flex-column flex-grow-1">
                      <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-3">
                        <span className="editorial-badge">
                          <i
                            className={`bi ${
                              item.type === "Broadcast Interview"
                                ? "bi-broadcast"
                                : item.type === "Institutional Forum"
                                  ? "bi-bank"
                                  : item.type === "Media Feature"
                                    ? "bi-newspaper"
                                    : item.type === "Video Feature"
                                      ? "bi-play-btn"
                                      : "bi-mic"
                            }`}
                            aria-hidden="true"
                          />
                          {item.type}
                        </span>
                        <span
                          className="small fw-semibold"
                          style={{ color: "var(--ink-muted)" }}
                        >
                          {item.date || "Date pending"}
                        </span>
                      </div>
                      {item.verificationStatus === "needs_confirmation" && (
                        <p
                          className="small mb-2 fw-semibold"
                          style={{ color: "#c0392b" }}
                        >
                          <i
                            className="bi bi-hourglass-split me-1"
                            aria-hidden="true"
                          />
                          NV — metadata pending verification
                        </p>
                      )}

                      <div className="d-flex align-items-center gap-3 mb-3">
                        {item.outletLogo && (
                          <span
                            className="d-inline-flex align-items-center justify-content-center px-2 py-1 rounded"
                            style={{
                              background: "#fff",
                              border: "1px solid var(--border-subtle, #e5e0d8)",
                              minHeight: "44px",
                            }}
                          >
                            <img
                              src={item.outletLogo}
                              alt={`${item.outlet} logo`}
                              style={{
                                maxHeight: "30px",
                                maxWidth: "130px",
                                objectFit: "contain",
                                filter: item.logoInvert ? "invert(1)" : "none",
                              }}
                            />
                          </span>
                        )}
                        <p
                          className="small fw-semibold text-uppercase mb-0"
                          style={{
                            color: "var(--color-emerald-accessible)",
                            letterSpacing: "0.08em",
                          }}
                        >
                          {item.outlet}
                        </p>
                      </div>
                      <h3 className="h4 mb-3">{item.title}</h3>
                      <p className="mb-3" style={{ fontSize: "0.94rem" }}>
                        {item.summary}
                      </p>

                      <div className="mt-auto pt-3 border-top">
                        <p
                          className="small fw-semibold text-uppercase mb-2"
                          style={{
                            color: "var(--ink-muted)",
                            fontSize: "0.72rem",
                            letterSpacing: "0.08em",
                          }}
                        >
                          Core Discussion Themes
                        </p>
                        <ul className="list-unstyled mb-3 d-flex flex-column gap-1">
                          {item.keyThemes.map((theme) => (
                            <li
                              key={theme}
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
                              <span>{theme}</span>
                            </li>
                          ))}
                        </ul>

                        {item.externalUrl && (
                          <a
                            href={item.externalUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-executive btn-executive-outline"
                          >
                            <span>
                              {item.type === "Media Feature" ||
                              item.resourceType === "article"
                                ? "Read Original Article"
                                : item.type === "Industry Summit"
                                  ? "View Official Summit Page"
                                  : item.type === "Broadcast Interview" ||
                                      item.type === "Institutional Forum"
                                    ? "View Original Broadcast"
                                    : "Watch on YouTube"}
                            </span>
                            <i
                              className="bi bi-box-arrow-up-right"
                              aria-hidden="true"
                            />
                          </a>
                        )}
                      </div>
                    </div>
                  </article>
                </Reveal>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Speaking Themes for Event Conveners */}
      <section className="section-pad">
        <div className="container">
          <Reveal>
            <div className="mb-5" style={{ maxWidth: "720px" }}>
              <span className="editorial-eyebrow">
                Keynote &amp; Panel Contributions
              </span>
              <h2 className="mb-2">Selected Speaking Topics</h2>
              <p className="mb-0">
                Available for policy summits, investor forums, executive
                education sessions, and multilateral agricultural dialogues.
              </p>
            </div>
          </Reveal>

          <div className="row g-4">
            {SPEAKING_TOPICS.map((topic, idx) => (
              <div key={topic.title} className="col-md-6">
                <Reveal delay={(idx % 2) * 0.06} className="h-100">
                  <div className="editorial-card">
                    <span className="editorial-index d-block mb-2">
                      0{idx + 1}
                    </span>
                    <h3 className="h5 mb-2">{topic.title}</h3>
                    <p className="mb-0 small">{topic.detail}</p>
                  </div>
                </Reveal>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad-sm section-surface border-top">
        <div className="container">
          <Reveal>
            <div className="d-flex flex-wrap align-items-center justify-content-between gap-3">
              <p className="mb-0 small" style={{ color: "var(--ink-muted)" }}>
                Prefer the visual record? Browse broadcast, forum and field
                photography in the dedicated archive.
              </p>
              <Link
                to="/gallery?section=media"
                className="btn-executive btn-executive-outline"
              >
                <i className="bi bi-images" aria-hidden="true" />
                <span>Open Media Gallery</span>
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <ExecutiveCtaBand
        eyebrow="Speaking & Press Desk"
        heading="Invite Richard Ogundele for Keynote Addresses, Panels or Broadcast Analysis"
        description="Submit event dates, programme themes, and institutional context via the executive enquiry desk."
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
