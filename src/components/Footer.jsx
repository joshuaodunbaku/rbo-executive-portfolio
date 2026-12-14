import { Link } from "react-router-dom";
import { EXECUTIVE_PROFILE } from "../data/executiveData";
import styles from "./Footer.module.css";

/**
 * Footer – Multi-column corporate editorial footer featuring executive positioning,
 * site navigation, active institutional appointments, contact desk, social links,
 * and legal compliance pages.
 */
export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer} role="contentinfo">
      <div className="container">
        <div className="row g-4 g-lg-5">
          {/* Column 1: About & Social Presence */}
          <div className="col-lg-4">
            <div className="d-flex align-items-center gap-3">
              <span className={styles.monogram} aria-hidden="true">
                RO
              </span>
              <div>
                <p className={styles.brandTitle}>
                  {EXECUTIVE_PROFILE.displayName}
                </p>
                <span className={styles.brandSubtitle}>
                  Agribusiness &amp; PSD Executive
                </span>
              </div>
            </div>

            <p className={styles.aboutText}>
              Advancing agricultural value chains, market systems development,
              agricultural data infrastructure, and strategic public-private
              partnerships across Nigeria and Africa for over 25 years.
            </p>

            <div
              className={styles.socialRow}
              aria-label="Professional and media profiles"
            >
              <a
                href={EXECUTIVE_PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.socialBtn}
                aria-label="Richard Ogundele on LinkedIn"
                title="LinkedIn Profile"
              >
                <i className="bi bi-linkedin" aria-hidden="true" />
              </a>
              <a
                href={EXECUTIVE_PROFILE.jmsfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.socialBtn}
                aria-label="JMSF Agribusiness Nigeria website"
                title="JMSF Agribusiness Nigeria"
              >
                <i className="bi bi-globe2" aria-hidden="true" />
              </a>
              <a
                href={EXECUTIVE_PROFILE.lbsNadihNewsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.socialBtn}
                aria-label="NADIH at Lagos Business School"
                title="NADIH – Lagos Business School"
              >
                <i className="bi bi-bank" aria-hidden="true" />
              </a>
              <a
                href="https://www.youtube.com/watch?v=M_gGB0DeY2g"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.socialBtn}
                aria-label="CNBC Africa Broadcast Archive"
                title="Broadcast Media Archive"
              >
                <i className="bi bi-broadcast" aria-hidden="true" />
              </a>
              <Link
                to="/contact"
                className={styles.socialBtn}
                aria-label="Contact Richard Ogundele"
                title="Direct Executive Enquiry"
              >
                <i className="bi bi-envelope" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Column 2: Quick Navigation */}
          <div className="col-sm-6 col-lg-2">
            <h2 className={styles.colHeading}>Navigation</h2>
            <ul className={styles.linkList}>
              <li>
                <Link to="/" className={styles.footerLink}>
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className={styles.footerLink}>
                  About Richard
                </Link>
              </li>
              <li>
                <Link to="/expertise" className={styles.footerLink}>
                  Areas of Expertise
                </Link>
              </li>
              <li>
                <Link to="/leadership-projects" className={styles.footerLink}>
                  Leadership &amp; Projects
                </Link>
              </li>
              <li>
                <Link to="/publications" className={styles.footerLink}>
                  Insights &amp; Publications
                </Link>
              </li>
              <li>
                <Link to="/media-recognition" className={styles.footerLink}>
                  Media &amp; Recognition
                </Link>
              </li>
              <li>
                <Link to="/gallery" className={styles.footerLink}>
                  Visual Gallery
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Active Institutional Mandates */}
          <div className="col-sm-6 col-lg-3">
            <h2 className={styles.colHeading}>Executive Appointments</h2>
            <div className="d-flex flex-column gap-3">
              <div className={styles.affiliationItem}>
                <span className={styles.affiliationRole}>
                  Technical Director
                </span>
                Nigeria Agribusiness Data &amp; Investment Hub (NADIH), Lagos
                Business School
              </div>
              <div className={styles.affiliationItem}>
                <span className={styles.affiliationRole}>
                  Founder &amp; CEO
                </span>
                JMSF Agribusiness Nigeria Limited
              </div>
              <div className={styles.affiliationItem}>
                <span className={styles.affiliationRole}>
                  Executive Chairman
                </span>
                Greenport Nigeria Project (Greenport Ng)
              </div>
            </div>
          </div>

          {/* Column 4: Executive Contact & Enquiries */}
          <div className="col-lg-3">
            <h2 className={styles.colHeading}>Enquiries &amp; Office</h2>
            <ul className={styles.linkList}>
              <li
                className="d-flex align-items-start gap-2 small"
                style={{ color: "var(--ink-on-dark-muted)" }}
              >
                <i
                  className="bi bi-geo-alt mt-1"
                  style={{ color: "var(--color-emerald)" }}
                  aria-hidden="true"
                />
                <span>Abuja (FCT) &amp; Lagos, Nigeria</span>
              </li>
              <li
                className="d-flex align-items-start gap-2 small"
                style={{ color: "var(--ink-on-dark-muted)" }}
              >
                <i
                  className="bi bi-envelope mt-1"
                  style={{ color: "var(--color-emerald)" }}
                  aria-hidden="true"
                />
                <a
                  href={`mailto:${EXECUTIVE_PROFILE.contactDeskEmail}`}
                  className={styles.legalLink}
                >
                  {EXECUTIVE_PROFILE.contactDeskEmail}
                </a>
              </li>
              <li
                className="d-flex align-items-start gap-2 small"
                style={{ color: "var(--ink-on-dark-muted)" }}
              >
                <i
                  className="bi bi-award mt-1"
                  style={{ color: "var(--color-emerald)" }}
                  aria-hidden="true"
                />
                <span>
                  Fellow, Institute of Agribusiness Management Nigeria (FIAMN)
                </span>
              </li>
            </ul>

            <div className="mt-3 pt-1">
              <Link
                to="/contact"
                className="btn-executive btn-executive-emerald w-100"
                style={{ fontSize: "0.86rem", padding: "0.68rem 1rem" }}
              >
                <span>Strategic Enquiry Desk</span>
                <i className="bi bi-arrow-right" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Legal Row */}
        <div
          className={`${styles.bottomBar} d-flex flex-column flex-md-row align-items-center justify-content-between gap-2`}
        >
          <p className="mb-0" style={{ color: "var(--ink-on-dark-muted)" }}>
            &copy; {currentYear} {EXECUTIVE_PROFILE.fullName}. All rights
            reserved.
          </p>
          <div className="d-flex align-items-center gap-3 flex-wrap justify-content-center">
            <Link to="/privacy-policy" className={styles.legalLink}>
              Privacy Policy
            </Link>
            <span aria-hidden="true" style={{ opacity: 0.4 }}>
              |
            </span>
            <Link to="/terms-and-conditions" className={styles.legalLink}>
              Terms &amp; Conditions
            </Link>
            <span aria-hidden="true" style={{ opacity: 0.4 }}>
              |
            </span>
            <Link to="/contact" className={styles.legalLink}>
              Advisory &amp; Speaking
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
