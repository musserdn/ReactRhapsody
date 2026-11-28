import { useRef, useState } from "react";
import ResumeDetails from "../components/ResumeDetails";
import useResumePdf from "../hooks/useResumePdf";

export default function Resume() {
  const resumeRef = useRef(null);
  const [showPhone, setShowPhone] = useState(false);
  const [showEmail, setShowEmail] = useState(false);
  const phoneValue = atob("NjUxODA4MDQwMw==");
  const emailValue = atob("bXVzc2VyZG5AZ21haWwuY29t");
  const { downloadPdf, isGenerating, pdfError } = useResumePdf(resumeRef, phoneValue, emailValue);
  const formattedPhone = `(${phoneValue.slice(0, 3)}) ${phoneValue.slice(3, 6)}-${phoneValue.slice(6)}`;

  return <section ref={resumeRef} className="container py-12 resume" aria-labelledby="resume-heading">
    <header className="resume-header">
      <h1 id="resume-heading" className="fs-4xl fw-bold mb-3">Dan Musser</h1>
      <p className="resume-summary mb-4">Product leader with 10+ years of experience connecting business strategy, operational expertise, and technology to deliver measurable business results. Experienced in enterprise product management, warehouse operations, technical delivery, and cross-functional leadership.</p>
      <ul className="resume-contact-list list-unstyled d-flex flex-wrap align-items-center gap-3 mb-4" aria-label="Contact information">
        <li><span className="d-inline-flex align-items-center gap-2"><i className="bi bi-geo-alt-fill" aria-hidden="true" />Minneapolis, MN</span></li>
        <li>{showPhone ? <a className="d-inline-flex align-items-center gap-2" href={`tel:+1${phoneValue}`}><i className="bi bi-telephone-fill" aria-hidden="true" />{formattedPhone}</a> : <button type="button" className="btn btn-link p-0 border-0 text-decoration-none d-inline-flex align-items-center gap-2" onClick={() => setShowPhone(true)} aria-label="Reveal phone number"><i className="bi bi-telephone-fill" aria-hidden="true" />Reveal phone</button>}</li>
        <li>{showEmail ? <a className="d-inline-flex align-items-center gap-2" href={`mailto:${emailValue}`}><i className="bi bi-envelope-fill" aria-hidden="true" />{emailValue}</a> : <button type="button" className="btn btn-link p-0 border-0 text-decoration-none d-inline-flex align-items-center gap-2" onClick={() => setShowEmail(true)} aria-label="Reveal email address"><i className="bi bi-envelope-fill" aria-hidden="true" />Reveal email</button>}</li>
        <li><a className="d-inline-flex align-items-center gap-2" href="https://www.linkedin.com/in/musserdn/" target="_blank" rel="noopener noreferrer"><i className="bi bi-linkedin brand-linkedin" aria-hidden="true" />/musserdn</a></li>
      </ul>
      <button type="button" className="btn-solid theme-primary text-decoration-none d-inline-flex resume-download" onClick={downloadPdf} disabled={isGenerating}>
        <i className={isGenerating ? "bi bi-arrow-repeat me-2" : "bi bi-download me-2"} aria-hidden="true" />
        {isGenerating ? "Generating\u2026" : "Download Resume"}
      </button>
      {pdfError && <p className="fg-secondary small mt-3 mb-0" role="alert">{pdfError}</p>}
    </header>
    <ResumeDetails />
  </section>;
}
