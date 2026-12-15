import { useState, useMemo } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { SeoHead } from "../components/SeoHead";
import { Reveal } from "../components/Reveal";
import { ExecutiveCtaBand } from "../components/ExecutiveCtaBand";
import { LightboxModal } from "../components/LightboxGallery";
import { CaptionWithNotes } from "../components/CaptionWithNotes";
import {
  FLAGSHIP_PROJECTS,
  LIGHTBOX_GALLERY,
  PROJECT_GALLERY,
  MEDIA_GALLERY,
  AWARDS_GALLERY,
  CERTIFICATES_GALLERY,
} from "../data/executiveData";

const GALLERY_SECTIONS = [
  { id: "all", label: "All Images" },
  { id: "projects", label: "Verified Projects" },
  { id: "tomato", label: "Fresh Produce & Tomato" },
  { id: "postharvest", label: "Post-Harvest & Crates" },
  { id: "fieldwork", label: "Fieldwork & Engagement" },
  { id: "livestock", label: "Livestock & Value Chains" },
  { id: "greenport", label: "Greenport Nigeria" },
  { id: "nadih", label: "NADIH & Forums" },
  { id: "media", label: "Speaking, Broadcast & Recognition" },
  { id: "awards", label: "Awards & Milestones" },
  { id: "publications", label: "Publications & Resources" },
];

/**
 * GalleryPage – Visual portfolio showcasing project evidence,
 * media appearances, awards, and professional certificates with
 * filtering, search, and lightbox functionality.
 */
export function GalleryPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const selectedCategory = searchParams.get("section") || "all";
  const [searchQuery, setSearchQuery] = useState("");
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const projectFilter = searchParams.get("project");
  const filteredProject = projectFilter
    ? FLAGSHIP_PROJECTS.find((p) => p.id === projectFilter)
    : null;

  const featuredImages = LIGHTBOX_GALLERY.filter((img) => img.featured);
  const [leadImage, secondImage, ...restFeatured] = featuredImages;

  const openFeaturedLightbox = (image) => {
    const idx = allImages.findIndex((img) => img.id === image.id);
    openLightbox(idx >= 0 ? idx : 0);
  };

  // Combine all gallery collections
  const allImages = useMemo(() => {
    let combined = [
      ...LIGHTBOX_GALLERY.map((img) => ({ ...img, collection: "main" })),
      ...PROJECT_GALLERY.map((img) => ({ ...img, collection: "projects" })),
      ...MEDIA_GALLERY.map((img) => ({ ...img, collection: "media" })),
      ...AWARDS_GALLERY.map((img) => ({ ...img, collection: "awards" })),
      ...CERTIFICATES_GALLERY.map((img) => ({ ...img, collection: "certificates" })),
    ];

    // Section filter (spec-aligned categories)
    if (selectedCategory !== "all") {
      combined = combined.filter((img) => img.section === selectedCategory);
    }

    // Deep-link filter: /gallery?project=<id> shows only that project's images
    if (projectFilter) {
      combined = combined.filter((img) => img.relatedProject === projectFilter);
    }

    // Filter by search query
    const normalizedQuery = searchQuery.trim().toLowerCase();
    if (normalizedQuery) {
      combined = combined.filter(
        (img) =>
          img.title.toLowerCase().includes(normalizedQuery) ||
          img.caption.toLowerCase().includes(normalizedQuery) ||
          img.category.toLowerCase().includes(normalizedQuery) ||
          (img.tags && img.tags.some((tag) => tag.toLowerCase().includes(normalizedQuery)))
      );
    }

    // Sort by date (newest first)
    return combined.sort((a, b) => {
      const dateA = parseInt(a.date) || 0;
      const dateB = parseInt(b.date) || 0;
      return dateB - dateA;
    });
  }, [selectedCategory, searchQuery, projectFilter]);

  const openLightbox = (index) => {
    setLightboxIndex(index);
  };

  // Category pills own the URL: picking a section clears any ?project=
  // deep-link so the two filters never conflict, and "All" drops the param.
  const handleCategorySelect = (id) => {
    const next = new URLSearchParams();
    if (id !== "all") next.set("section", id);
    setSearchParams(next);
    setSearchQuery("");
  };

  return (
    <>
      <SeoHead
        title="Visual Portfolio Gallery"
        description="Photographic evidence of Richard Ogundele's agribusiness projects, media appearances, awards, and professional certificates spanning over 25 years of executive leadership."
        path="/gallery"
      />

      {/* Page Header Band */}
      <section className="page-hero-band">
        <div className="container">
          <nav className="breadcrumb-editorial" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <i className="bi bi-chevron-right small" aria-hidden="true" />
            <span aria-current="page">Visual Portfolio Gallery</span>
          </nav>
          <span className="editorial-eyebrow editorial-eyebrow-light">
            Project Evidence &amp; Professional Documentation
          </span>
          <h1 className="mb-2">Visual Portfolio Gallery</h1>
          <p className="mb-0 small">
            {allImages.length} {allImages.length === 1 ? "image" : "images"}
          </p>
        </div>
      </section>

      {/* Selected Visual Evidence */}
      {featuredImages.length > 0 && (
        <section className="section-pad section-surface border-bottom">
          <div className="container">
            <Reveal>
              <div className="mb-5" style={{ maxWidth: "720px" }}>
                <span className="editorial-eyebrow">
                  Gallery Highlights
                </span>
                <h2 className="mb-2">Work and Public Appearances</h2>
                <p className="mb-0">
                  A selection of photographs and project materials from Richard
                  Ogundele's professional work.
                </p>
              </div>
            </Reveal>

            <div className="row g-4">
              {leadImage && (
                <div className="col-lg-7">
                  <Reveal className="h-100">
                    <button
                      type="button"
                      className="editorial-card overflow-hidden w-100 text-start border-0 p-0"
                      onClick={() => openFeaturedLightbox(leadImage)}
                      aria-label={`View ${leadImage.title} in lightbox`}
                    >
                      <div
                        className="position-relative"
                        style={{ aspectRatio: "16 / 10" }}
                      >
                        {leadImage.src ? (
                          <img
                            src={leadImage.src}
                            alt={leadImage.alt}
                            className="w-100 h-100 object-fit-cover"
                          />
                        ) : (
                          <div
                            className="w-100 h-100 d-flex align-items-center justify-content-center p-4 text-center"
                            style={{ background: "var(--bg-subtle)", color: "var(--ink-muted)" }}
                            role="img"
                            aria-label={leadImage.alt}
                          >
                            {leadImage.alt}
                          </div>
                        )}
                        <span
                          className="badge bg-dark bg-opacity-75 text-white position-absolute top-0 end-0 m-2"
                          style={{ fontSize: "0.7rem" }}
                        >
                          <i className="bi bi-arrows-fullscreen me-1" aria-hidden="true" />
                          Expand
                        </span>
                      </div>
                      <div className="p-4">
                        <span className="small fw-semibold text-uppercase" style={{ color: "var(--color-emerald-accessible)", letterSpacing: "0.08em" }}>
                          {leadImage.category}
                        </span>
                        <h3 className="h4 mb-2 mt-1">{leadImage.title}</h3>
                        <p className="mb-0 small" style={{ color: "var(--ink-muted)" }}>
                          <CaptionWithNotes>{leadImage.caption}</CaptionWithNotes>
                        </p>
                      </div>
                    </button>
                  </Reveal>
                </div>
              )}
              {secondImage && (
                <div className="col-lg-5">
                  <Reveal delay={0.08} className="h-100">
                    <button
                      type="button"
                      className="editorial-card overflow-hidden w-100 text-start border-0 p-0 h-100"
                      onClick={() => openFeaturedLightbox(secondImage)}
                      aria-label={`View ${secondImage.title} in lightbox`}
                    >
                      <div
                        className="position-relative"
                        style={{ aspectRatio: "16 / 9" }}
                      >
                        {secondImage.src ? (
                          <img
                            src={secondImage.src}
                            alt={secondImage.alt}
                            className="w-100 h-100 object-fit-cover"
                          />
                        ) : (
                          <div
                            className="w-100 h-100 d-flex align-items-center justify-content-center p-4 text-center"
                            style={{ background: "var(--bg-subtle)", color: "var(--ink-muted)" }}
                            role="img"
                            aria-label={secondImage.alt}
                          >
                            {secondImage.alt}
                          </div>
                        )}
                      </div>
                      <div className="p-3">
                        <span className="small fw-semibold text-uppercase" style={{ color: "var(--color-emerald-accessible)", letterSpacing: "0.08em" }}>
                          {secondImage.category}
                        </span>
                        <h3 className="h5 mb-1 mt-1">{secondImage.title}</h3>
                      </div>
                    </button>
                  </Reveal>
                </div>
              )}
            </div>

            {restFeatured.length > 0 && (
              <div className="row g-4 mt-1">
                {restFeatured.map((image) => (
                  <div key={image.id} className="col-sm-6 col-lg-3">
                    <Reveal className="h-100">
                      <button
                        type="button"
                        className="editorial-card overflow-hidden w-100 text-start border-0 p-0 h-100"
                        onClick={() => openFeaturedLightbox(image)}
                        aria-label={`View ${image.title} in lightbox`}
                      >
                        <div
                          className="position-relative"
                          style={{ aspectRatio: "4 / 3" }}
                        >
                          {image.src ? (
                            <img
                              src={image.src}
                              alt={image.alt}
                              className="w-100 h-100 object-fit-cover"
                              loading="lazy"
                            />
                          ) : (
                            <div
                              className="w-100 h-100 d-flex align-items-center justify-content-center p-3 text-center"
                              style={{ background: "var(--bg-subtle)", color: "var(--ink-muted)", fontSize: "0.8rem" }}
                              role="img"
                              aria-label={image.alt}
                            >
                              {image.alt}
                            </div>
                          )}
                        </div>
                        <div className="p-3">
                          <span className="small fw-semibold text-uppercase" style={{ color: "var(--color-emerald-accessible)", letterSpacing: "0.06em" }}>
                            {image.category}
                          </span>
                          <h3 className="h6 mb-0 mt-1">{image.title}</h3>
                        </div>
                      </button>
                    </Reveal>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>
      )}

      {/* Filters & Search */}
      <section className="section-pad section-surface border-bottom">
        <div className="container">
          <div className="row g-4 align-items-center">
            <div className="col-lg-8">
              <Reveal>
                <div className="d-flex flex-wrap gap-2">
                  {GALLERY_SECTIONS.map((cat) => (
                    <button
                      key={cat.id}
                      type="button"
                      className={`btn btn-sm ${
                        selectedCategory === cat.id
                          ? "btn-executive btn-executive-primary"
                          : "btn-outline"
                      }`}
                      onClick={() => handleCategorySelect(cat.id)}
                      aria-pressed={selectedCategory === cat.id}
                    >
                      {cat.label}
                    </button>
                  ))}
                </div>
              </Reveal>
            </div>
            <div className="col-lg-4">
              <Reveal delay={0.1}>
                <input
                  type="search"
                  className="form-control"
                  placeholder="Search by title, category, or tags..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  aria-label="Search gallery images"
                />
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="section-pad">
        <div className="container">
          {filteredProject && (
            <Reveal>
              <div
                className="editorial-card-static px-4 py-3 mb-4 d-flex flex-wrap align-items-center justify-content-between gap-2"
                style={{ borderLeft: "4px solid var(--color-emerald)" }}
              >
                <div>
                  <span className="small fw-semibold text-uppercase" style={{ color: "var(--color-emerald-accessible)", letterSpacing: "0.08em" }}>
                    Project Photo Archive
                  </span>
                  <p className="mb-0 fw-semibold">{filteredProject.title}</p>
                </div>
                <Link
                  to="/gallery"
                  className="small fw-semibold"
                  style={{ color: "var(--color-emerald-accessible)" }}
                >
                  <i className="bi bi-x-circle me-1" aria-hidden="true" />
                  Show all images
                </Link>
              </div>
            </Reveal>
          )}
          {allImages.length > 0 ? (
            <div className="row g-4">
              {allImages.map((image, idx) => (
                <div key={image.id} className="col-sm-6 col-lg-4 col-xl-3">
                  <Reveal delay={(idx % 8) * 0.05}>
                    <article className="editorial-card overflow-hidden">
                      <div
                        className="position-relative cursor-pointer"
                        style={{ aspectRatio: "4/3", backgroundColor: "var(--bg-subtle)" }}
                        onClick={() => openLightbox(idx)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" || e.key === " ") {
                            e.preventDefault();
                            openLightbox(idx);
                          }
                        }}
                        role="button"
                        tabIndex={0}
                        aria-label={`View ${image.title} in lightbox`}
                      >
                        {image.src ? (
                          <>
                            <img
                              src={image.src}
                              alt={image.alt}
                              className="w-100 h-100 object-fit-cover"
                              loading="lazy"
                            />
                            <div className="position-absolute top-0 end-0 m-2">
                              <span
                                className="badge bg-dark bg-opacity-75 text-white"
                                style={{ fontSize: "0.7rem" }}
                              >
                                <i className="bi bi-arrows-fullscreen me-1" aria-hidden="true" />
                                Expand
                              </span>
                            </div>
                          </>
                        ) : (
                          <div
                            className="w-100 h-100 d-flex align-items-center justify-content-center p-3 text-center"
                            style={{ color: "var(--ink-muted)", lineHeight: 1.45 }}
                            role="img"
                            aria-label={image.alt}
                          >
                            <span>{image.alt}</span>
                          </div>
                        )}
                      </div>
                      <div className="p-3">
                        <span className="small text-muted mb-1 d-block">
                          {image.category}
                        </span>
                        <h3 className="h6 mb-2">{image.title}</h3>
                        <div className="d-flex flex-wrap align-items-center gap-x-3 gap-y-1 mb-2">
                          {image.verificationStatus === "needs_confirmation" && (
                            <span
                              className="badge"
                              style={{
                                backgroundColor: "transparent",
                                color: "#c0392b",
                                border: "none",
                                fontSize: "0.72rem",
                                fontWeight: 700,
                                letterSpacing: "0.05em",
                                padding: 0,
                              }}
                              aria-hidden="true"
                            >
                              <i className="bi bi-hourglass-split me-1" />
                              NV
                            </span>
                          )}
                          {image.date && (
                            <span className="small text-muted">
                              <i className="bi bi-calendar3 me-1" aria-hidden="true" />
                              {image.date}
                            </span>
                          )}
                          {image.location && (
                            <span className="small text-muted">
                              <i className="bi bi-geo-alt me-1" aria-hidden="true" />
                              {image.location}
                            </span>
                          )}
                          {image.mediaType === "video" && (
                            <span
                              className="badge"
                              style={{
                                backgroundColor: "var(--color-emerald)",
                                fontSize: "0.68rem",
                              }}
                            >
                              <i className="bi bi-play-circle me-1" aria-hidden="true" />
                              Video
                            </span>
                          )}
                        </div>
                        {image.caption && (
                          <p
                            className="small mb-2"
                            style={{
                              color: "var(--ink-muted)",
                              fontSize: "0.82rem",
                              lineHeight: 1.45,
                            }}
                          >
                            <CaptionWithNotes>{image.caption}</CaptionWithNotes>
                          </p>
                        )}
                        <div className="d-flex flex-wrap align-items-center gap-3">
                          {image.relatedProject && (
                          <div className="mt-2">
                            <Link
                              to={`/leadership-projects#${image.relatedProject}`}
                              className="small fw-semibold"
                              style={{ color: "var(--color-emerald-accessible)" }}
                            >
                              <span>View Project</span>
                              <i className="bi bi-arrow-right ms-1 small" aria-hidden="true" />
                            </Link>
                          </div>
                        )}
                        {image.relatedMedia && (
                          <Link
                            to="/media-recognition"
                            className="small fw-semibold"
                            style={{ color: "var(--color-emerald-accessible)" }}
                          >
                            <span>View Media Appearance</span>
                            <i className="bi bi-arrow-right ms-1 small" aria-hidden="true" />
                          </Link>
                        )}
                        {image.sourceUrl && (
                          <a
                            href={image.sourceUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="small fw-semibold"
                            style={{ color: "var(--color-emerald-accessible)" }}
                          >
                            <span>
                              {image.mediaType === "video"
                                ? "Watch Video"
                                : "Original Source"}
                            </span>
                            <i className="bi bi-box-arrow-up-right ms-1 small" aria-hidden="true" />
                          </a>
                        )}
                        </div>
                      </div>
                    </article>
                  </Reveal>
                </div>
              ))}
            </div>
          ) : (
            <Reveal>
              <div className="text-center py-5">
                <i
                  className="bi bi-images display-4 mb-3"
                  style={{ color: "var(--ink-muted)" }}
                  aria-hidden="true"
                />
                <h3 className="h4 mb-2">No images found</h3>
                <p className="text-muted mb-0">
                  {searchQuery
                    ? "Try adjusting your search terms or filters."
                    : selectedCategory !== "all"
                      ? `No verified ${
                          GALLERY_SECTIONS.find((s) => s.id === selectedCategory)
                            ?.label.toLowerCase() ?? ""
                        } items are published yet. Check back as the archive grows.`
                      : "Images will be added to this gallery as they become available."}
                </p>
              </div>
            </Reveal>
          )}
        </div>
      </section>

      {/* Lightbox */}
      <LightboxModal
        images={allImages}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onSelectIndex={setLightboxIndex}
      />

      {/* CTA Band */}
      <ExecutiveCtaBand />
    </>
  );
}
