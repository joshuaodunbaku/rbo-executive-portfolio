import { Link } from "react-router-dom";
import { EXECUTIVE_PROFILE } from "../data/executiveData";
import { Reveal } from "./Reveal";

/**
 * ExecutiveCtaBand – Purposeful deep-forest editorial call-to-action band for
 * institutional partnerships, policy advisory, and keynote speaking invitations.
 */
export function ExecutiveCtaBand({
  eyebrow = "Strategic Engagement & Institutional Collaboration",
  heading = "Partner on Evidence-Based Agribusiness & Market Systems Transformation",
  description = "Available for institutional partnerships, agribusiness investment advisory, agricultural data governance dialogue, policy forums, and executive speaking engagements across Africa and internationally.",
}) {
  return (
    <section className="section-pad-sm section-forest">
      <div className="container">
        <Reveal>
          <div className="row align-items-center g-4">
            <div className="col-lg-8">
              <span className="editorial-eyebrow editorial-eyebrow-light">
                {eyebrow}
              </span>
              <h2 className="mb-3">{heading}</h2>
              <p
                className="mb-0"
                style={{ maxWidth: "680px", fontSize: "1.02rem" }}
              >
                {description}
              </p>
            </div>
            <div className="col-lg-4 d-flex flex-column flex-sm-row flex-lg-column gap-3 align-items-stretch align-items-lg-end">
              <Link
                to="/contact"
                className="btn-executive btn-executive-emerald"
              >
                <span>Initiate Professional Enquiry</span>
                <i className="bi bi-arrow-right" aria-hidden="true" />
              </Link>
              <a
                href={EXECUTIVE_PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-executive btn-executive-outline-light"
              >
                <i className="bi bi-linkedin" aria-hidden="true" />
                <span>Connect on LinkedIn</span>
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
