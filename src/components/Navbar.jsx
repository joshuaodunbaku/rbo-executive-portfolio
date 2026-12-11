import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { EXECUTIVE_PROFILE } from "../data/executiveData";
import styles from "./Navbar.module.css";

const PRIMARY_NAV = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Expertise", to: "/expertise" },
  { label: "Leadership & Projects", to: "/leadership-projects" },
  { label: "Publications", to: "/publications" },
  { label: "Media & Recognition", to: "/media-recognition" },
];

/**
 * Navbar – Fixed editorial header with scroll state elevation,
 * WCAG-accessible navigation landmarks, and responsive mobile drawer.
 */
export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { pathname } = useLocation();

  // Close mobile drawer whenever route changes
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  // Monitor scroll for subtle executive elevation
  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 18);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Dismiss mobile drawer on Escape key and lock body scroll while open
  useEffect(() => {
    if (!mobileMenuOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") setMobileMenuOpen(false);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [mobileMenuOpen]);

  return (
    <>
      <header
        className={`${styles.header} ${isScrolled ? styles.headerScrolled : ""}`}
        role="banner"
      >
        <div className={`container ${styles.inner}`}>
          {/* Brand Monogram & Executive Identity */}
          <Link
            to="/"
            className={styles.brand}
            aria-label="Richard Ogundele – Home"
          >
            <span className={styles.monogram} aria-hidden="true">
              RO
            </span>
            <span className={styles.brandText}>
              <span className={styles.brandName}>
                {EXECUTIVE_PROFILE.fullName}
              </span>
              <span className={styles.brandRole}>
                Agribusiness Executive · FIAMN · FHSN
              </span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav
            className="d-none d-xl-block"
            aria-label="Primary executive navigation"
          >
            <ul className={styles.navList}>
              {PRIMARY_NAV.map((item) => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    end={item.to === "/"}
                    className={({ isActive }) =>
                      `${styles.navLink} ${isActive ? styles.navLinkActive : ""}`
                    }
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          {/* Desktop Actions */}
          <div className={`d-none d-xl-flex ${styles.desktopActions}`}>
            <a
              href={EXECUTIVE_PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.linkedinIcon}
              aria-label="Connect with Richard Ogundele on LinkedIn"
              title="LinkedIn Profile"
            >
              <i className="bi bi-linkedin" aria-hidden="true" />
            </a>
            <Link
              to="/contact"
              className="btn-executive btn-executive-primary py-2 px-3"
              style={{ fontSize: "0.875rem" }}
            >
              <span>Enquire</span>
              <i className="bi bi-arrow-up-right" aria-hidden="true" />
            </Link>
          </div>

          {/* Mobile / Tablet Hamburger Button */}
          <button
            type="button"
            className={`d-xl-none ${styles.menuToggle}`}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={
              mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"
            }
          >
            <i
              className={`bi ${mobileMenuOpen ? "bi-x-lg" : "bi-list"}`}
              aria-hidden="true"
            />
          </button>
        </div>
      </header>

      {/* Responsive Off-Canvas Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div
              className={styles.mobileBackdrop}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
              onClick={() => setMobileMenuOpen(false)}
              aria-hidden="true"
            />
            <motion.nav
              id="mobile-navigation-drawer"
              className={styles.mobileDrawer}
              aria-label="Mobile executive navigation"
              initial={{ opacity: 0, y: -16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="container">
                <ul className={styles.mobileNavList}>
                  {PRIMARY_NAV.map((item) => (
                    <li key={item.to}>
                      <NavLink
                        to={item.to}
                        end={item.to === "/"}
                        className={({ isActive }) =>
                          `${styles.mobileNavLink} ${
                            isActive ? styles.mobileNavLinkActive : ""
                          }`
                        }
                      >
                        <span>{item.label}</span>
                        <i
                          className="bi bi-chevron-right small"
                          aria-hidden="true"
                        />
                      </NavLink>
                    </li>
                  ))}
                  <li>
                    <NavLink
                      to="/contact"
                      className={({ isActive }) =>
                        `${styles.mobileNavLink} ${
                          isActive ? styles.mobileNavLinkActive : ""
                        }`
                      }
                    >
                      <span>Contact &amp; Enquiries</span>
                      <i
                        className="bi bi-chevron-right small"
                        aria-hidden="true"
                      />
                    </NavLink>
                  </li>
                </ul>

                <div className={styles.mobileDivider} />

                <div className="d-flex flex-column flex-sm-row gap-2 align-items-stretch align-items-sm-center justify-content-between">
                  <Link
                    to="/contact"
                    className="btn-executive btn-executive-primary text-center"
                  >
                    <i className="bi bi-envelope-paper" aria-hidden="true" />
                    <span>Initiate Strategic Enquiry</span>
                  </Link>
                  <a
                    href={EXECUTIVE_PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-executive btn-executive-outline text-center"
                  >
                    <i className="bi bi-linkedin" aria-hidden="true" />
                    <span>LinkedIn Profile</span>
                  </a>
                </div>
              </div>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
