import { Link } from "react-router-dom";
import { SeoHead } from "../components/SeoHead";
import { Reveal } from "../components/Reveal";
import { EXECUTIVE_PROFILE } from "../data/executiveData";

/**
 * PrivacyPolicyPage — Data protection and privacy notice aligned with the
 * Nigeria Data Protection Act (NDPA) and international executive website standards.
 */
export function PrivacyPolicyPage() {
  return (
    <>
      <SeoHead
        title="Privacy Policy"
        description="Privacy Policy governing how professional enquiry details and visitor information are handled on the official executive website of Richard Ogundele."
        path="/privacy-policy"
      />

      <section className="page-hero-band">
        <div className="container">
          <nav className="breadcrumb-editorial" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <i className="bi bi-chevron-right small" aria-hidden="true" />
            <span aria-current="page">Privacy Policy</span>
          </nav>
          <span className="editorial-eyebrow editorial-eyebrow-light">
            Governance &amp; Data Stewardship
          </span>
          <h1 className="mb-2">Privacy Policy</h1>
          <p className="mb-0 small">Effective Date: January 2026</p>
        </div>
      </section>

      <section className="section-pad">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-9">
              <Reveal>
                <div className="editorial-card-static p-4 p-lg-5">
                  <h2 className="h4 mb-3">1. Purpose &amp; Scope</h2>
                  <p>
                    This Privacy Policy explains how personal and institutional
                    information submitted through the official executive website
                    of <strong>{EXECUTIVE_PROFILE.fullName}</strong> is
                    collected, used, protected, and retained. We are committed
                    to transparent, lawful data stewardship aligned with the
                    Nigeria Data Protection Act (NDPA) and recognised
                    international data protection standards.
                  </p>

                  <h2 className="h4 mt-4 mb-3">
                    2. Information You Voluntarily Provide
                  </h2>
                  <p>
                    When you submit a professional enquiry via our Contact page
                    or correspond directly by email, you may provide:
                  </p>
                  <ul>
                    <li>Full name and professional title or role</li>
                    <li>
                      Organisation, ministry, institution, or enterprise name
                    </li>
                    <li>
                      Professional email address and communication preferences
                    </li>
                    <li>
                      Enquiry category, subject matter, proposed dates, and
                      supporting message context
                    </li>
                  </ul>

                  <h2 className="h4 mt-4 mb-3">
                    3. How Your Information Is Used
                  </h2>
                  <p>
                    Information submitted through this website is used strictly
                    for legitimate professional communication, including:
                  </p>
                  <ul>
                    <li>
                      Responding to strategic partnership, institutional
                      collaboration, and advisory enquiries
                    </li>
                    <li>
                      Coordinating speaking invitations, policy forums, academic
                      engagements, or accredited media interviews
                    </li>
                    <li>
                      Routing institutional correspondence appropriately across
                      affiliated desks (such as NADIH, JMSF Agribusiness Nigeria
                      Limited, or Greenport Nigeria Project) where relevant to
                      your request
                    </li>
                  </ul>
                  <p>
                    We never sell, rent, or trade your personal contact details
                    to third parties for commercial marketing.
                  </p>

                  <h2 className="h4 mt-4 mb-3">
                    4. External Links &amp; Third-Party Publications
                  </h2>
                  <p>
                    This website contains links to external third-party
                    platforms, including LinkedIn, Lagos Business School
                    (Pan-Atlantic University), JMSF Agribusiness Nigeria
                    Limited, CNBC Africa, and YouTube. Once you navigate to an
                    external website, your interaction is governed by that
                    platform's respective privacy policy.
                  </p>

                  <h2 className="h4 mt-4 mb-3">
                    5. Data Security &amp; Retention
                  </h2>
                  <p>
                    Reasonable administrative and technical safeguards are
                    maintained to protect submitted correspondence from
                    unauthorised access, disclosure, or alteration. Enquiry
                    records are retained only for as long as reasonably
                    necessary to fulfil professional communication or applicable
                    legal obligations.
                  </p>

                  <h2 className="h4 mt-4 mb-3">6. Your Rights</h2>
                  <p>
                    You may request access to, correction of, or deletion of
                    personal information previously submitted via our enquiry
                    desk at any time by contacting{" "}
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
                      to="/contact"
                      className="btn-executive btn-executive-primary"
                    >
                      Contact Executive Desk
                    </Link>
                    <Link
                      to="/terms-and-conditions"
                      className="btn-executive btn-executive-outline"
                    >
                      View Terms &amp; Conditions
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
