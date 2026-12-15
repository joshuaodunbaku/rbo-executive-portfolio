import { useEffect } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";

import styles from "./LightboxGallery.module.css";
import { CaptionWithNotes } from "./CaptionWithNotes";

/**
 * LightboxModal – Full-screen accessible image lightbox viewer supporting
 * Escape, ArrowLeft, ArrowRight keyboard controls, thumbnail navigation, and captions.
 */
export function LightboxModal({ images, activeIndex, onClose, onSelectIndex }) {
  const isOpen =
    activeIndex !== null && activeIndex >= 0 && activeIndex < images.length;

  useEffect(() => {
    if (!isOpen || activeIndex === null) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose();
      } else if (event.key === "ArrowRight") {
        onSelectIndex((activeIndex + 1) % images.length);
      } else if (event.key === "ArrowLeft") {
        onSelectIndex((activeIndex - 1 + images.length) % images.length);
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, activeIndex, images.length, onClose, onSelectIndex]);

  const currentImage =
    isOpen && activeIndex !== null ? images[activeIndex] : null;

  return (
    <AnimatePresence>
      {isOpen && currentImage && activeIndex !== null && (
        <motion.div
          className={styles.overlay}
          role="dialog"
          aria-modal="true"
          aria-label={`Image lightbox viewer: ${currentImage.title}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.24 }}
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
        >
          {/* Top Control Bar */}
          <div className={styles.topBar}>
            <span className={styles.counter}>
              Archive {String(activeIndex + 1).padStart(2, "0")} /{" "}
              {String(images.length).padStart(2, "0")}
            </span>
            <button
              type="button"
              className={styles.closeBtn}
              onClick={onClose}
              aria-label="Close lightbox viewer"
            >
              <i className="bi bi-x-lg" aria-hidden="true" />
            </button>
          </div>

          {/* Image Stage & Prev / Next Controls */}
          <div className={styles.stage}>
            {images.length > 1 && (
              <button
                type="button"
                className={`${styles.navArrow} ${styles.prevArrow}`}
                onClick={() =>
                  onSelectIndex(
                    (activeIndex - 1 + images.length) % images.length,
                  )
                }
                aria-label="Previous image"
              >
                <i className="bi bi-chevron-left" aria-hidden="true" />
              </button>
            )}

            <AnimatePresence mode="wait">
              <motion.div
                key={currentImage.id}
                className={styles.imageBox}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              >
                {currentImage.src ? (
                  <img
                    src={currentImage.src}
                    alt={currentImage.alt}
                    className={styles.image}
                  />
                ) : (
                  <div
                    className={styles.image}
                    role="img"
                    aria-label={currentImage.alt}
                    style={{
                      display: "grid",
                      placeItems: "center",
                      padding: "2rem",
                      color: "#fff",
                      textAlign: "center",
                      fontSize: "1rem",
                    }}
                  >
                    {currentImage.alt}
                  </div>
                )}
              </motion.div>
            </AnimatePresence>

            {images.length > 1 && (
              <button
                type="button"
                className={`${styles.navArrow} ${styles.nextArrow}`}
                onClick={() => onSelectIndex((activeIndex + 1) % images.length)}
                aria-label="Next image"
              >
                <i className="bi bi-chevron-right" aria-hidden="true" />
              </button>
            )}
          </div>

          {/* Caption & Thumbnail Preview Strip */}
          <div className={styles.captionPanel}>
            <span className={styles.captionCategory}>
              {currentImage.category}
            </span>
            <h3 className={styles.captionTitle}>{currentImage.title}</h3>
            <p className={styles.captionText}>
              <CaptionWithNotes>{currentImage.caption}</CaptionWithNotes>
            </p>

            {(currentImage.sourceUrl ||
              currentImage.relatedProject ||
              currentImage.relatedMedia) && (
              <div
                className="d-flex flex-wrap align-items-center gap-3 mt-2"
                style={{ fontSize: "0.82rem" }}
              >
                {currentImage.sourceUrl && (
                  <a
                    href={currentImage.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="fw-semibold"
                    style={{ color: "var(--color-emerald)" }}
                  >
                    <i className="bi bi-box-arrow-up-right me-1" aria-hidden="true" />
                    {(currentImage.resourceType === "video" ||
                      currentImage.mediaType === "video")
                      ? "Watch original video"
                      : "View original source"}
                  </a>
                )}
                {currentImage.relatedProject && (
                  <Link
                    to={`/leadership-projects#${currentImage.relatedProject}`}
                    className="fw-semibold"
                    style={{ color: "var(--color-emerald)" }}
                  >
                    <i className="bi bi-journal-text me-1" aria-hidden="true" />
                    Related project
                  </Link>
                )}
                {currentImage.relatedMedia && (
                  <Link
                    to="/media-recognition"
                    className="fw-semibold"
                    style={{ color: "var(--color-emerald)" }}
                  >
                    <i className="bi bi-broadcast me-1" aria-hidden="true" />
                    Media appearance
                  </Link>
                )}
              </div>
            )}

            {images.length > 1 && (
              <div
                className={styles.thumbStrip}
                aria-label="Select gallery image"
              >
                {images.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    className={`${styles.thumbBtn} ${
                      idx === activeIndex ? styles.thumbActive : ""
                    }`}
                    onClick={() => onSelectIndex(idx)}
                    aria-label={`View ${item.title}`}
                    aria-current={idx === activeIndex ? "true" : undefined}
                  >
                    {item.src ? (
                      <img src={item.src} alt="" aria-hidden="true" />
                    ) : (
                      <span className={styles.noImageThumb} aria-hidden="true" />
                    )}
                  </button>
                ))}
              </div>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
