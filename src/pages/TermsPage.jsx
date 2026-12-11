import { Link } from "react-router-dom";
import { SeoHead } from "../components/SeoHead";
import { Reveal } from "../components/Reveal";
import { EXECUTIVE_PROFILE } from "../data/executiveData";

/**
 * TermsPage – Terms and Conditions of use for the official executive website
 * of Richard Ogundele.
 */
export function TermsPage() {
  return (
    <>
      <SeoHead
        title="Terms & Conditions"
        description="Terms and Conditions governing use of the official executive portfolio website of Richard Ogundele, FIAMN."
        path="/terms-and-conditions"
      />

      <section className="page-hero-band">
        <div className="container">
          <nav className="breadcrumb-editorial" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <i className="bi bi-chevron-right small" aria-hidden="true" />
            <span aria-current="page">Terms &amp; Conditions</span>
          </nav>
          <span className="editorial-eyebrow editorial-eyebrow-light">
            Website Governance &amp; Disclaimers
          </span>
          <h1 className="mb-2">Terms &amp; Conditions</h1>
          <p className="mb-0 small">Effective Date: January 2026</p>
        </div>
      </section>

      <section className="section-pad">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-9">
              <Reveal>
                <div className="editorial-card-static p-4 p-lg-5">
                  <h2 className="h4 mb-3">1. Acceptance of Terms</h2>
                  <p>
                    By accessing and browsing this official executive platform
                    of <strong>{EXECUTIVE_PROFILE.fullName}</strong>, you agree
                    to comply with these Terms &amp; Conditions and all
                    applicable laws of the Federal Republic of Nigeria.
                  </p>

                  <h2 className="h4 mt-4 mb-3">
                    2. Informational Purpose &amp; Advisory Disclaimer
                  </h2>
                  <p>
                    Content published on this website–including executive
                    summaries, sector commentary, agricultural policy
                    reflections, and project documentation–is provided solely
                    for professional, institutional, and informational purposes.
                    Nothing on this website constitutes binding investment,
                    financial, legal, or formal consulting advice without a
                    separately executed written engagement agreement.
                  </p>

                  <h2 className="h4 mt-4 mb-3">
                    3. Institutional Distinctions
                  </h2>
                  <p>
                    References to institutions, development agencies, academic
                    hosts (including Lagos Business School, Pan-Atlantic
                    University), organisations (including NADIH, JMSF
                    Agribusiness Nigeria Limited, and Greenport Nigeria
                    Project), and prior programmes (including UK DFID GEMS4 and
                    GIZ) accurately describe documented professional
                    appointments, collaborations, and advisory engagements.
                    Views expressed in personal articles or broadcast commentary
                    represent professional analysis and do not automatically
                    represent official policy positions of partner institutions
                    unless explicitly stated.
                  </p>

                  <h2 className="h4 mt-4 mb-3">4. Intellectual Property</h2>
                  <p>
                    All original biographical text, editorial layouts, custom
                    design elements, and curated documentation on this website
                    are protected by applicable copyright and intellectual
                    property laws. Accredited media and conference organisers
                    may cite biographical details with accurate attribution to
                    Richard Ogundele. Reproduction of original site content for
                    commercial misuse is prohibited.
                  </p>

                  <h2 className="h4 mt-4 mb-3">
                    5. External Third-Party Links
                  </h2>
                  <p>
                    External links to published articles, television interviews,
                    or institutional portals are provided for verification and
                    reader convenience. We do not control the availability or
                    ongoing editorial policies of third-party websites.
                  </p>

                  <h2 className="h4 mt-4 mb-3">
                    6. Governing Law &amp; Enquiries
                  </h2>
                  <p>
                    These Terms &amp; Conditions are governed by the laws of the
                    Federal Republic of Nigeria. Questions regarding these terms
                    may be directed to{" "}
                    <a
                      href={`mailto:${EXECUTIVE_PROFILE.contactDeskEmail}`}
                      className="fw-semibold"
                    >
                      {EXECUTIVE_PROFILE.contactDeskEmail}
                    </a>
                    .
                  </p>

                  <div className="pt-4 mt-4 border-top d-flex flex-wrap gap-3">
                    <Link
                      to="/privacy-policy"
                      className="btn-executive btn-executive-outline"
                    >
                      View Privacy Policy
                    </Link>
                    <Link
                      to="/contact"
                      className="btn-executive btn-executive-primary"
                    >
                      Contact Executive Desk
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
