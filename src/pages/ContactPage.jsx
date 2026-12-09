import { useState } from "react";
import { Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import { SeoHead } from "../components/SeoHead";
import { Reveal } from "../components/Reveal";
import { EXECUTIVE_PROFILE } from "../data/executiveData";

const ENQUIRY_TYPES = [
  "Strategic Institutional Partnership",
  "Agribusiness Advisory & Consulting",
  "NADIH Data & Research Collaboration",
  "Speaking & Keynote Invitation",
  "Media & Policy Commentary",
  "Board / Executive Governance",
  "Other Professional Enquiry",
];

/**
 * ContactPage — Executive enquiry desk powered by React Hook Form with
 * full validation, accessible error announcements, and institutional desk details.
 */
export function ContactPage() {
  const [submittedData, setSubmittedData] = useState(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    mode: "onTouched",
    defaultValues: {
      enquiryType: ENQUIRY_TYPES[0],
      consent: false,
    },
  });

  const onSubmit = async (data) => {
    // Brief simulated processing delay for polished executive UX
    await new Promise((resolve) => setTimeout(resolve, 450));
    const refId = `RO-${new Date().getFullYear()}-${Math.floor(
      1000 + Math.random() * 9000,
    )}`;
    setSubmittedData({
      name: data.fullName,
      category: data.enquiryType,
      referenceId: refId,
    });
    reset();
  };

  return (
    <>
      <SeoHead
        title="Contact & Strategic Enquiries"
        description="Contact Richard Ogundele for institutional partnerships, agribusiness investment advisory, NADIH data collaborations, keynote speaking invitations, and media policy commentary."
        path="/contact"
      />

      {/* Page Header Band */}
      <section className="page-hero-band">
        <div className="container">
          <nav className="breadcrumb-editorial" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <i className="bi bi-chevron-right small" aria-hidden="true" />
            <span aria-current="page">Contact &amp; Enquiries</span>
          </nav>
          <span className="editorial-eyebrow editorial-eyebrow-light">
            Executive Enquiry Desk
          </span>
          <h1 className="mb-3" style={{ maxWidth: "780px" }}>
            Initiate Strategic Partnerships, Advisory or Speaking Engagements
          </h1>
          <p
            className="mb-0"
            style={{ maxWidth: "700px", fontSize: "1.06rem" }}
          >
            Welcoming enquiries from government ministries, development
            partners, multilateral agencies, investors, agribusiness executives,
            academic institutions, and accredited media organisations.
          </p>
        </div>
      </section>

      {/* Main Contact Form + Executive Desk Information */}
      <section className="section-pad">
        <div className="container">
          <div className="row g-5">
            {/* Left Column: Validated Executive Contact Form */}
            <div className="col-lg-7">
              <Reveal>
                <div className="editorial-card-static p-4 p-lg-5">
                  <span className="editorial-eyebrow">
                    Direct Professional Enquiry
                  </span>
                  <h2 className="h3 mb-2">Submit an Enquiry Brief</h2>
                  <p className="small mb-4">
                    Please provide institutional context and proposed timelines
                    so your enquiry can be routed appropriately. Fields marked
                    with <span className="text-danger">*</span> are required.
                  </p>

                  {submittedData ? (
                    <div
                      className="p-4 rounded-3"
                      role="status"
                      aria-live="polite"
                      style={{
                        backgroundColor: "var(--color-emerald-soft)",
                        border: "1px solid var(--color-emerald)",
                      }}
                    >
                      <div className="d-flex align-items-start gap-3">
                        <i
                          className="bi bi-check-circle-fill fs-3"
                          style={{ color: "var(--color-forest)" }}
                          aria-hidden="true"
                        />
                        <div>
                          <h3
                            className="h4 mb-2"
                            style={{ color: "var(--color-forest)" }}
                          >
                            Enquiry Received — Reference #
                            {submittedData.referenceId}
                          </h3>
                          <p
                            className="mb-2"
                            style={{ color: "var(--ink-primary)" }}
                          >
                            Thank you, <strong>{submittedData.name}</strong>.
                            Your <strong>{submittedData.category}</strong> brief
                            has been logged with the Executive Enquiry Desk of
                            Richard Ogundele.
                          </p>
                          <p
                            className="small mb-4"
                            style={{ color: "var(--ink-secondary)" }}
                          >
                            For urgent institutional or press correspondence,
                            you may also reach out directly via{" "}
                            <a
                              href={`mailto:${EXECUTIVE_PROFILE.contactDeskEmail}`}
                              className="fw-semibold"
                            >
                              {EXECUTIVE_PROFILE.contactDeskEmail}
                            </a>{" "}
                            or connect on LinkedIn.
                          </p>
                          <button
                            type="button"
                            className="btn-executive btn-executive-primary"
                            onClick={() => setSubmittedData(null)}
                          >
                            Submit Another Enquiry
                          </button>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit(onSubmit)} noValidate>
                      <div className="row g-3">
                        {/* Full Name */}
                        <div className="col-md-6">
                          <label
                            htmlFor="fullName"
                            className="form-label form-label-executive"
                          >
                            Full Name <span className="text-danger">*</span>
                          </label>
                          <input
                            id="fullName"
                            type="text"
                            autoComplete="name"
                            placeholder="e.g. Dr. Amina Bello"
                            className={`form-control form-control-executive ${
                              errors.fullName ? "is-invalid" : ""
                            }`}
                            aria-invalid={Boolean(errors.fullName)}
                            {...register("fullName", {
                              required: "Please enter your full name.",
                              minLength: {
                                value: 2,
                                message: "Name must be at least 2 characters.",
                              },
                            })}
                          />
                          {errors.fullName && (
                            <div className="invalid-feedback">
                              {errors.fullName.message}
                            </div>
                          )}
                        </div>

                        {/* Email Address */}
                        <div className="col-md-6">
                          <label
                            htmlFor="email"
                            className="form-label form-label-executive"
                          >
                            Professional Email{" "}
                            <span className="text-danger">*</span>
                          </label>
                          <input
                            id="email"
                            type="email"
                            autoComplete="email"
                            placeholder="name@institution.org"
                            className={`form-control form-control-executive ${
                              errors.email ? "is-invalid" : ""
                            }`}
                            aria-invalid={Boolean(errors.email)}
                            {...register("email", {
                              required:
                                "Please provide a professional email address.",
                              pattern: {
                                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                                message: "Please enter a valid email address.",
                              },
                            })}
                          />
                          {errors.email && (
                            <div className="invalid-feedback">
                              {errors.email.message}
                            </div>
                          )}
                        </div>

                        {/* Organisation */}
                        <div className="col-md-6">
                          <label
                            htmlFor="organisation"
                            className="form-label form-label-executive"
                          >
                            Organisation / Institution{" "}
                            <span className="text-danger">*</span>
                          </label>
                          <input
                            id="organisation"
                            type="text"
                            autoComplete="organization"
                            placeholder="Ministry, DFI, University, or Enterprise"
                            className={`form-control form-control-executive ${
                              errors.organisation ? "is-invalid" : ""
                            }`}
                            aria-invalid={Boolean(errors.organisation)}
                            {...register("organisation", {
                              required:
                                "Please specify your organisation or institution.",
                            })}
                          />
                          {errors.organisation && (
                            <div className="invalid-feedback">
                              {errors.organisation.message}
                            </div>
                          )}
                        </div>

                        {/* Role / Title */}
                        <div className="col-md-6">
                          <label
                            htmlFor="roleTitle"
                            className="form-label form-label-executive"
                          >
                            Role / Title
                          </label>
                          <input
                            id="roleTitle"
                            type="text"
                            autoComplete="organization-title"
                            placeholder="e.g. Programme Director"
                            className="form-control form-control-executive"
                            {...register("roleTitle")}
                          />
                        </div>

                        {/* Enquiry Category */}
                        <div className="col-12">
                          <label
                            htmlFor="enquiryType"
                            className="form-label form-label-executive"
                          >
                            Nature of Enquiry{" "}
                            <span className="text-danger">*</span>
                          </label>
                          <select
                            id="enquiryType"
                            className={`form-select form-select-executive ${
                              errors.enquiryType ? "is-invalid" : ""
                            }`}
                            aria-invalid={Boolean(errors.enquiryType)}
                            {...register("enquiryType", {
                              required: "Please select an enquiry category.",
                            })}
                          >
                            {ENQUIRY_TYPES.map((type) => (
                              <option key={type} value={type}>
                                {type}
                              </option>
                            ))}
                          </select>
                          {errors.enquiryType && (
                            <div className="invalid-feedback">
                              {errors.enquiryType.message}
                            </div>
                          )}
                        </div>

                        {/* Subject */}
                        <div className="col-12">
                          <label
                            htmlFor="subject"
                            className="form-label form-label-executive"
                          >
                            Subject <span className="text-danger">*</span>
                          </label>
                          <input
                            id="subject"
                            type="text"
                            placeholder="Concise summary of the proposed collaboration or invitation"
                            className={`form-control form-control-executive ${
                              errors.subject ? "is-invalid" : ""
                            }`}
                            aria-invalid={Boolean(errors.subject)}
                            {...register("subject", {
                              required: "Please enter a concise subject line.",
                              minLength: {
                                value: 5,
                                message:
                                  "Subject must be at least 5 characters.",
                              },
                            })}
                          />
                          {errors.subject && (
                            <div className="invalid-feedback">
                              {errors.subject.message}
                            </div>
                          )}
                        </div>

                        {/* Message */}
                        <div className="col-12">
                          <label
                            htmlFor="message"
                            className="form-label form-label-executive"
                          >
                            Enquiry Details &amp; Timeline{" "}
                            <span className="text-danger">*</span>
                          </label>
                          <textarea
                            id="message"
                            rows={5}
                            placeholder="Outline objectives, institutional context, location, and key dates..."
                            className={`form-control form-control-executive ${
                              errors.message ? "is-invalid" : ""
                            }`}
                            aria-invalid={Boolean(errors.message)}
                            {...register("message", {
                              required:
                                "Please provide details of your enquiry.",
                              minLength: {
                                value: 20,
                                message:
                                  "Please include at least 20 characters so we understand your request.",
                              },
                            })}
                          />
                          {errors.message && (
                            <div className="invalid-feedback">
                              {errors.message.message}
                            </div>
                          )}
                        </div>

                        {/* Privacy Policy Consent */}
                        <div className="col-12">
                          <div className="form-check mt-1">
                            <input
                              id="consent"
                              type="checkbox"
                              className={`form-check-input ${
                                errors.consent ? "is-invalid" : ""
                              }`}
                              aria-invalid={Boolean(errors.consent)}
                              {...register("consent", {
                                required:
                                  "Please acknowledge the Privacy Policy to submit your enquiry.",
                              })}
                            />
                            <label
                              htmlFor="consent"
                              className="form-check-label small"
                            >
                              I acknowledge that the details provided will be
                              used solely to respond to this professional
                              enquiry in accordance with the{" "}
                              <Link
                                to="/privacy-policy"
                                className="fw-semibold"
                              >
                                Privacy Policy
                              </Link>
                              . <span className="text-danger">*</span>
                            </label>
                            {errors.consent && (
                              <div className="invalid-feedback d-block">
                                {errors.consent.message}
                              </div>
                            )}
                          </div>
                        </div>

                        {/* Submit Action */}
                        <div className="col-12 mt-3">
                          <button
                            type="submit"
                            className="btn-executive btn-executive-primary w-100 w-sm-auto"
                            disabled={isSubmitting}
                          >
                            {isSubmitting ? (
                              <>
                                <span
                                  className="spinner-border spinner-border-sm"
                                  role="status"
                                  aria-hidden="true"
                                />
                                <span>Submitting Enquiry...</span>
                              </>
                            ) : (
                              <>
                                <span>Submit Executive Enquiry</span>
                                <i className="bi bi-send" aria-hidden="true" />
                              </>
                            )}
                          </button>
                        </div>
                      </div>
                    </form>
                  )}
                </div>
              </Reveal>
            </div>

            {/* Right Column: Institutional Desks & Contact Channels */}
            <div className="col-lg-5">
              <Reveal delay={0.1}>
                <div className="d-flex flex-column gap-4">
                  {/* Direct Channels */}
                  <div className="editorial-card-static p-4">
                    <span className="editorial-eyebrow">Direct Channels</span>
                    <h2 className="h4 mb-3">Executive Contact Details</h2>

                    <div className="d-flex flex-column gap-3">
                      <div className="d-flex align-items-start gap-3">
                        <span className="icon-frame" aria-hidden="true">
                          <i className="bi bi-envelope" />
                        </span>
                        <div>
                          <p
                            className="small fw-semibold mb-0"
                            style={{ color: "var(--ink-primary)" }}
                          >
                            Advisory &amp; Institutional Desk
                          </p>
                          <a
                            href={`mailto:${EXECUTIVE_PROFILE.contactDeskEmail}`}
                            className="small fw-medium"
                          >
                            {EXECUTIVE_PROFILE.contactDeskEmail}
                          </a>
                        </div>
                      </div>

                      <div className="d-flex align-items-start gap-3">
                        <span className="icon-frame" aria-hidden="true">
                          <i className="bi bi-geo-alt" />
                        </span>
                        <div>
                          <p
                            className="small fw-semibold mb-0"
                            style={{ color: "var(--ink-primary)" }}
                          >
                            Primary Operating Bases
                          </p>
                          <p className="small mb-0">
                            Abuja (Federal Capital Territory) &amp; Lagos,
                            Nigeria
                          </p>
                        </div>
                      </div>

                      <div className="d-flex align-items-start gap-3">
                        <span className="icon-frame" aria-hidden="true">
                          <i className="bi bi-linkedin" />
                        </span>
                        <div>
                          <p
                            className="small fw-semibold mb-0"
                            style={{ color: "var(--ink-primary)" }}
                          >
                            Official Professional Network
                          </p>
                          <a
                            href={EXECUTIVE_PROFILE.linkedinUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="small fw-medium d-inline-flex align-items-center gap-1"
                          >
                            <span>linkedin.com/in/richard-ogundele</span>
                            <i
                              className="bi bi-box-arrow-up-right"
                              aria-hidden="true"
                            />
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Institutional Desks */}
                  <div className="editorial-card-static p-4">
                    <span className="editorial-eyebrow">
                      Institutional Affiliations
                    </span>
                    <h3 className="h5 mb-3">Active Organisational Mandates</h3>

                    <div className="d-flex flex-column gap-3">
                      <div className="pb-3 border-bottom">
                        <p
                          className="fw-semibold small mb-0"
                          style={{ color: "var(--color-forest)" }}
                        >
                          Nigeria Agribusiness Data &amp; Investment Hub (NADIH)
                        </p>
                        <p className="small mb-1">
                          Technical Director · Anchored at Lagos Business
                          School, Pan-Atlantic University, Lagos
                        </p>
                        <a
                          href={EXECUTIVE_PROFILE.lbsNadihNewsUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="small fw-semibold"
                        >
                          LBS Initiative Overview &rarr;
                        </a>
                      </div>

                      <div className="pb-3 border-bottom">
                        <p
                          className="fw-semibold small mb-0"
                          style={{ color: "var(--color-forest)" }}
                        >
                          JMSF Agribusiness Nigeria Limited
                        </p>
                        <p className="small mb-1">
                          Founder &amp; Chief Executive Officer · Abuja, FCT,
                          Nigeria
                        </p>
                        <a
                          href={EXECUTIVE_PROFILE.jmsfUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="small fw-semibold"
                        >
                          jmsfagribusiness.com &rarr;
                        </a>
                      </div>

                      <div>
                        <p
                          className="fw-semibold small mb-0"
                          style={{ color: "var(--color-forest)" }}
                        >
                          Greenport Nigeria Project (Greenport Ng)
                        </p>
                        <p className="small mb-0">
                          Executive Chairman · Controlled Environment
                          Agriculture &amp; Horticulture Impact Cluster
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Scope of Engagements */}
                  <div
                    className="p-4 rounded-3"
                    style={{
                      backgroundColor: "var(--color-forest)",
                      color: "#ffffff",
                    }}
                  >
                    <h3 className="h5 text-white mb-2">
                      Primary Engagement Areas
                    </h3>
                    <ul
                      className="list-unstyled mb-0 d-flex flex-column gap-2 small"
                      style={{ color: "var(--ink-on-dark-muted)" }}
                    >
                      <li className="d-flex gap-2">
                        <i
                          className="bi bi-check2"
                          style={{ color: "var(--color-emerald)" }}
                          aria-hidden="true"
                        />
                        <span>
                          Institutional &amp; Public-Private Partnerships
                        </span>
                      </li>
                      <li className="d-flex gap-2">
                        <i
                          className="bi bi-check2"
                          style={{ color: "var(--color-emerald)" }}
                          aria-hidden="true"
                        />
                        <span>
                          Agribusiness Investment &amp; Value Chain Advisory
                        </span>
                      </li>
                      <li className="d-flex gap-2">
                        <i
                          className="bi bi-check2"
                          style={{ color: "var(--color-emerald)" }}
                          aria-hidden="true"
                        />
                        <span>Agricultural Data Governance &amp; Research</span>
                      </li>
                      <li className="d-flex gap-2">
                        <i
                          className="bi bi-check2"
                          style={{ color: "var(--color-emerald)" }}
                          aria-hidden="true"
                        />
                        <span>
                          Keynote Speeches, Policy Forums &amp; Broadcast Media
                        </span>
                      </li>
                    </ul>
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
