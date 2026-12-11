import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { EXECUTIVE_PROFILE, HERO_SLIDES } from "../data/executiveData";
import styles from "./HeroCarousel.module.css";

const SLIDE_DURATION_MS = 7000;

/**
 * HeroCarousel — Executive rotating hero carousel showcasing Richard Ogundele's
 * portrait, credentials, active leadership mandates, and rotating editorial slides.
 */
export function HeroCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, SLIDE_DURATION_MS);
    return () => window.clearInterval(timer);
  }, [isPaused, activeIndex]);

  const currentSlide = HERO_SLIDES[activeIndex];

  const handlePrev = () => {
    setActiveIndex(
      (prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length,
    );
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  return (
    <section
      className={styles.hero}
      aria-roledescription="carousel"
      aria-label="Executive highlights and mandates of Richard Ogundele"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Crossfading Editorial Background Photography */}
      <div className={styles.bgLayer} aria-hidden="true">
        <AnimatePresence mode="sync">
          <motion.img
            key={currentSlide.id}
            src={currentSlide.image}
            alt=""
            className={styles.bgImage}
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
            style={{ position: "absolute", inset: 0 }}
          />
        </AnimatePresence>
      </div>

      {/* Deep Forest Editorial Scrim for Optimal Readability */}
      <div className={styles.scrim} aria-hidden="true" />

      <div className={`container ${styles.containerInner}`}>
        <div className="row align-items-center g-4 g-lg-5">
          {/* Left Narrative & Rotating Editorial Slide Content */}
          <div className="col-md-7 col-xl-7 order-2 order-md-1">
            <div className="d-none d-md-block">
            <div className={styles.identityPill}>
              <span className={styles.identityDot} aria-hidden="true" />
              <span>
                {EXECUTIVE_PROFILE.displayName} &nbsp;&middot;&nbsp; Over 25
                Years in Agribusiness &amp; PSD
              </span>
            </div>
            </div>

            <div className={`${styles.slideContentStage}`} aria-live="polite">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentSlide.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
                >
                  <span className={styles.slideEyebrow}>
                    {currentSlide.eyebrow}
                  </span>
                  <h1 className={styles.heroTitle}>{currentSlide.headline}</h1>
                  <p className={styles.heroLead}>{currentSlide.subheadline}</p>

                  <div className="d-flex flex-wrap gap-3">
                    <Link
                      to={currentSlide.ctaPath}
                      className="btn-executive btn-executive-emerald"
                    >
                      <span>{currentSlide.ctaLabel}</span>
                      <i className="bi bi-arrow-right" aria-hidden="true" />
                    </Link>
                    <Link
                      to="/about"
                      className="btn-executive btn-executive-outline-light"
                    >
                      <span>Executive Biography</span>
                    </Link>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Carousel Indicators & Controls */}
            <div className={styles.controlsBar}>
              <div
                className={styles.slideIndicators}
                role="tablist"
                aria-label="Select hero slide"
              >
                {HERO_SLIDES.map((slide, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={slide.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveIndex(idx)}
                      className={`${styles.slideTab} ${
                        isActive ? styles.slideTabActive : ""
                      }`}
                    >
                      <span>
                        0{idx + 1}. {slide.contextTag.split(" ")[0]}{" "}
                        {slide.contextTag.split(" ")[1]}
                      </span>
                      <span className={styles.slideTabTrack} aria-hidden="true">
                        {isActive && (
                          <motion.span
                            key={`progress-${activeIndex}-${isPaused}`}
                            className={styles.slideTabFill}
                            initial={{ width: isPaused ? "100%" : "0%" }}
                            animate={{ width: "100%" }}
                            transition={{
                              duration: isPaused ? 0 : SLIDE_DURATION_MS / 1000,
                              ease: "linear",
                            }}
                          />
                        )}
                      </span>
                    </button>
                  );
                })}
              </div>
              <div className={styles.arrowGroup}>
                <button
                  type="button"
                  className={styles.controlIconBtn}
                  onClick={() => setIsPaused((p) => !p)}
                  aria-label={
                    isPaused ? "Resume hero slideshow" : "Pause hero slideshow"
                  }
                  title={isPaused ? "Resume" : "Pause"}
                >
                  <i
                    className={`bi ${isPaused ? "bi-play-fill" : "bi-pause-fill"}`}
                    aria-hidden="true"
                  />
                </button>
                <button
                  type="button"
                  className={styles.controlIconBtn}
                  onClick={handlePrev}
                  aria-label="Previous hero slide"
                >
                  <i className="bi bi-chevron-left" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  className={styles.controlIconBtn}
                  onClick={handleNext}
                  aria-label="Next hero slide"
                >
                  <i className="bi bi-chevron-right" aria-hidden="true" />
                </button>
              </div>
            </div>
            
          </div>

          {/* Right Anchored Executive Portrait & Credentials */}
          <div className="col-md-5 col-xl-4 offset-xl-1 order-1 order-md-2">
            <div className="d-block d-md-none">
              <div className={styles.identityPill}>
                <span className={styles.identityDot} aria-hidden="true" />
                <span>
                  {EXECUTIVE_PROFILE.displayName} &nbsp;&middot;&nbsp; Over 25
                  Years in Agribusiness &amp; PSD
                </span>
              </div>
            </div>
            <motion.aside
              className={styles.portraitCard}
              aria-label="Executive profile summary"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.72,
                delay: 0.15,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <div className={styles.portraitImgWrap}>
                <img
                  src={EXECUTIVE_PROFILE.portrait}
                  alt={EXECUTIVE_PROFILE.portraitAlt}
                  className={`${styles.portraitImg}`}
                />
              </div>

              <div className={styles.portraitCaption}>
                <h2 className={styles.portraitName}>
                  {EXECUTIVE_PROFILE.displayName}
                </h2>
                <p className={styles.portraitMeta}>
                  Fellow, Institute of Agribusiness Management Nigeria
                </p>

                <div className={styles.mandatePills}>
                  <div className={styles.mandateLine}>
                    <i className="bi bi-circle-fill" aria-hidden="true" />
                    <span>
                      <strong>Technical Director</strong>, NADIH (Lagos Business
                      School)
                    </span>
                  </div>
                  <div className={styles.mandateLine}>
                    <i className="bi bi-circle-fill" aria-hidden="true" />
                    <span>
                      <strong>Founder &amp; CEO</strong>, JMSF Agribusiness
                      Nigeria Ltd
                    </span>
                  </div>
                  <div className={styles.mandateLine}>
                    <i className="bi bi-circle-fill" aria-hidden="true" />
                    <span>
                      <strong>Executive Chairman</strong>, Greenport Nigeria
                      Project
                    </span>
                  </div>
                </div>
              </div>
            </motion.aside>
          </div>
        </div>
      </div>
    </section>
  );
}
