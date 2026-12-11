import { Link } from "react-router-dom";
import { SeoHead } from "../components/SeoHead";
import { Reveal } from "../components/Reveal";

/**
 * NotFoundPage – Professional 404 page with executive branding,
 * providing clear navigation back to primary sections.
 */
export function NotFoundPage() {
  return (
    <>
      <SeoHead
        title="Page Not Found"
        description="The requested page could not be found. Navigate to Richard Ogundele's executive portfolio sections."
        path="/404"
        noIndex
      />

      <section className="section-pad section-surface min-vh-100 d-flex align-items-center">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-8 text-center">
              <Reveal>
                {/* Minimalist 404 Display */}
                <div
                  className="mb-4"
                  style={{
                    fontSize: "8rem",
                    fontWeight: 700,
                    lineHeight: 1,
                    color: "var(--color-emerald-accessible)",
                    fontFamily: "var(--font-heading)",
                  }}
                >
                  404
                </div>

                <span className="editorial-eyebrow mb-3 d-inline-block">
                  Page Not Found
                </span>

                <h1 className="mb-4">
                  The Page You're Looking For Doesn't Exist
                </h1>

                <p
                  className="mb-5 mx-auto"
                  style={{
                    maxWidth: "540px",
                    fontSize: "1.05rem",
                    color: "var(--ink-muted)",
                  }}
                >
                  The requested resource may have been moved, renamed, or is
                  temporarily unavailable. Please navigate to one of the verified
                  sections of Richard Ogundele's executive portfolio.
                </p>

                {/* Primary Navigation Options */}
                <div className="d-flex flex-column flex-sm-row justify-content-center gap-3 mb-5">
                  <Link to="/" className="btn-executive btn-executive-primary">
                    <span>Return to Home</span>
                    <i className="bi bi-house" aria-hidden="true" />
                  </Link>
                  <Link to="/about" className="btn-executive btn-executive-outline">
                    <span>Executive Biography</span>
                    <i className="bi bi-person" aria-hidden="true" />
                  </Link>
                  <Link
                    to="/contact"
                    className="btn-executive btn-executive-outline"
                  >
                    <span>Contact Information</span>
                    <i className="bi bi-envelope" aria-hidden="true" />
                  </Link>
                </div>

                {/* Quick Section Links */}
                <div
                  className="pt-4 border-top"
                  style={{ borderColor: "var(--border-subtle)" }}
                >
                  <p
                    className="small fw-semibold text-uppercase mb-3"
                    style={{
                      color: "var(--ink-muted)",
                      letterSpacing: "0.08em",
                      fontSize: "0.75rem",
                    }}
                  >
                    Explore Portfolio Sections
                  </p>
                  <div className="d-flex flex-wrap justify-content-center gap-2 gap-md-3">
                    <Link
                      to="/expertise"
                      className="small text-decoration-none fw-medium"
                      style={{ color: "var(--color-forest)" }}
                    >
                      Expertise Domains
                    </Link>
                    <span
                      className="small"
                      style={{ color: "var(--border-default)" }}
                    >
                      ·
                    </span>
                    <Link
                      to="/leadership-projects"
                      className="small text-decoration-none fw-medium"
                      style={{ color: "var(--color-forest)" }}
                    >
                      Leadership Projects
                    </Link>
                    <span
                      className="small"
                      style={{ color: "var(--border-default)" }}
                    >
                      ·
                    </span>
                    <Link
                      to="/publications"
                      className="small text-decoration-none fw-medium"
                      style={{ color: "var(--color-forest)" }}
                    >
                      Publications
                    </Link>
                    <span
                      className="small"
                      style={{ color: "var(--border-default)" }}
                    >
                      ·
                    </span>
                    <Link
                      to="/media-recognition"
                      className="small text-decoration-none fw-medium"
                      style={{ color: "var(--color-forest)" }}
                    >
                      Media & Awards
                    </Link>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
