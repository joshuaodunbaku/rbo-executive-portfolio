import { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { SeoHead } from "../components/SeoHead";
import { Reveal } from "../components/Reveal";
import { ExecutiveCtaBand } from "../components/ExecutiveCtaBand";
import { LightboxModal } from "../components/LightboxGallery";
import {
  LIGHTBOX_GALLERY,
  PROJECT_GALLERY,
  MEDIA_GALLERY,
  AWARDS_GALLERY,
  CERTIFICATES_GALLERY,
} from "../data/executiveData";

const GALLERY_CATEGORIES = [
  { id: "all", label: "All Images" },
  { id: "main", label: "Main Gallery" },
  { id: "projects", label: "Projects" },
  { id: "media", label: "Media & Speaking" },
  { id: "awards", label: "Awards" },
  { id: "certificates", label: "Certificates" },
];

/**
 * GalleryPage – Visual portfolio showcasing project evidence,
 * media appearances, awards, and professional certificates with
 * filtering, search, and lightbox functionality.
 */
export function GalleryPage() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [lightboxIndex, setLightboxIndex] = useState(null);

  // Combine all gallery collections
  const allImages = useMemo(() => {
    const collections = {
      main: LIGHTBOX_GALLERY,
      projects: PROJECT_GALLERY,
      media: MEDIA_GALLERY,
      awards: AWARDS_GALLERY,
      certificates: CERTIFICATES_GALLERY,
    };

    let combined = [];
    if (selectedCategory === "all") {
      combined = [
        ...LIGHTBOX_GALLERY.map((img) => ({ ...img, collection: "main" })),
        ...PROJECT_GALLERY.map((img) => ({ ...img, collection: "projects" })),
        ...MEDIA_GALLERY.map((img) => ({ ...img, collection: "media" })),
        ...AWARDS_GALLERY.map((img) => ({ ...img, collection: "awards" })),
        ...CERTIFICATES_GALLERY.map((img) => ({ ...img, collection: "certificates" })),
      ];
    } else {
      combined = collections[selectedCategory]?.map((img) => ({
        ...img,
        collection: selectedCategory,
      })) || [];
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
  }, [selectedCategory, searchQuery]);

  const openLightbox = (index) => {
    setLightboxIndex(index);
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

      {/* Filters & Search */}
      <section className="section-pad section-surface border-bottom">
        <div className="container">
          <div className="row g-4 align-items-center">
            <div className="col-lg-8">
              <Reveal>
                <div className="d-flex flex-wrap gap-2">
                  {GALLERY_CATEGORIES.map((cat) => (
                    <button
                      key={cat.id}
                      type="button"
                      className={`btn btn-sm ${
                        selectedCategory === cat.id
                          ? "btn-executive btn-executive-primary"
                          : "btn-outline"
                      }`}
                      onClick={() => setSelectedCategory(cat.id)}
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
                      </div>
                      <div className="p-3">
                        <span className="small text-muted mb-1 d-block">
                          {image.category}
                        </span>
                        <h3 className="h6 mb-2">{image.title}</h3>
                        {image.date && (
                          <span className="small text-muted">
                            {image.date}
                          </span>
                        )}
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
                          <div className="mt-2">
                            <Link
                              to="/media-recognition"
                              className="small fw-semibold"
                              style={{ color: "var(--color-emerald-accessible)" }}
                            >
                              <span>View Media Appearance</span>
                              <i className="bi bi-arrow-right ms-1 small" aria-hidden="true" />
                            </Link>
                          </div>
                        )}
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
