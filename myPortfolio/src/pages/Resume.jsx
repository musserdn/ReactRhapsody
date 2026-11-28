import { useRef, useState } from "react";

export default function Resume() {
  const resumeRef = useRef(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [pdfError, setPdfError] = useState("");
  const [showPhone, setShowPhone] = useState(false);
  const [showEmail, setShowEmail] = useState(false);

  const [phoneValue] = useState(() => atob("NjUxODA4MDQwMw=="));
  const [emailValue] = useState(() => atob("bXVzc2VyZG5AZ21haWwuY29t"));

  const revealPhone = () => {
    setShowPhone(true);
  };

  const revealEmail = () => {
    setShowEmail(true);
  };

  const downloadPdf = async () => {
    if (!resumeRef.current || isGenerating) return;

    setIsGenerating(true);
    setPdfError("");

    let captureClone = null;

    try {
      const [{ default: html2canvasPro }, { jsPDF }] = await Promise.all([
        import("html2canvas-pro"),
        import("jspdf"),
      ]);

      captureClone = resumeRef.current.cloneNode(true);
      captureClone.style.position = "absolute";
      captureClone.style.left = "-10000px";
      captureClone.style.top = "0";
      captureClone.style.width = "1200px";
      captureClone.style.maxWidth = "1200px";
      captureClone.style.padding = "0";
      captureClone.style.margin = "0";
      captureClone.style.background = "#ffffff";

      captureClone.querySelectorAll(".resume-download").forEach((element) => {
        element.remove();
      });

      const pdfPhone = `(${phoneValue.slice(0, 3)}) ${phoneValue.slice(3, 6)}-${phoneValue.slice(6)}`;
      const pdfEmail = emailValue;

      captureClone
        .querySelectorAll(".resume-contact-list button")
        .forEach((element) => {
          const label = element.getAttribute("aria-label") ?? "";
          let href;
          let text;

          if (
            /phone/i.test(label) ||
            element.textContent?.includes("Reveal phone")
          ) {
            href = `tel:+1${phoneValue}`;
            text = pdfPhone;
          } else if (
            /email/i.test(label) ||
            element.textContent?.includes("Reveal email")
          ) {
            href = `mailto:${pdfEmail}`;
            text = pdfEmail;
          }

          if (href) {
            const link = document.createElement("a");
            link.href = href;
            link.className = "d-inline-flex align-items-center gap-2";

            const icon = document.createElement("i");
            icon.className = href.startsWith("tel:")
              ? "bi bi-telephone-fill"
              : "bi bi-envelope-fill";
            icon.setAttribute("aria-hidden", "true");

            link.append(icon, document.createTextNode(text));
            element.replaceWith(link);
          }
        });

      const capturedHeader = captureClone.querySelector(".resume-header");
      if (capturedHeader) {
        capturedHeader.style.width = "100%";
        capturedHeader.style.maxWidth = "100%";
        capturedHeader.style.margin = "0 0 12px";
        capturedHeader.style.padding = "0 0 12px";
      }

      const capturedSummary = captureClone.querySelector(".resume-summary");
      if (capturedSummary) {
        capturedSummary.style.maxWidth = "100%";
        capturedSummary.style.marginBottom = "0";
      }

      const capturedRow = captureClone.querySelector(".row.g-8");
      if (capturedRow) {
        capturedRow.style.display = "grid";
        capturedRow.style.gridTemplateColumns = "32% 64%";
        capturedRow.style.columnGap = "4%";
        capturedRow.style.alignItems = "start";
        capturedRow.style.width = "100%";
        capturedRow.style.margin = "0";

        capturedRow.querySelectorAll(".col-12").forEach((column) => {
          column.style.width = "100%";
          column.style.maxWidth = "100%";
          column.style.padding = "0";
          column.style.margin = "0";
          column.style.minWidth = "0";
        });
      }

      const capturedLeadership = Array.from(
        captureClone.querySelectorAll(".resume-section"),
      ).find((section) => section.textContent?.includes("Leadership Approach"));
      if (capturedLeadership) {
        capturedLeadership.style.width = "100%";
        capturedLeadership.style.maxWidth = "100%";
        capturedLeadership.style.margin = "8px 0 0";
        capturedLeadership.style.padding = "8px 0 0";
      }

      document.body.appendChild(captureClone);

      const canvas = await html2canvasPro(captureClone, {
        backgroundColor: "#ffffff",
        scale: 2,
        useCORS: true,
        logging: false,
        windowWidth: 1200,
        onclone: (clonedDocument) => {
          const printStyle = clonedDocument.createElement("style");
          printStyle.textContent = `
            .resume, .resume * { box-shadow: none !important; text-shadow: none !important; }
            .resume { background: #ffffff !important; color: #202522 !important; }
            .resume-download { display: none !important; }
            .resume-header { max-width: 100% !important; }
            .resume-summary { max-width: 100% !important; }
          `;
          clonedDocument.head.appendChild(printStyle);

          const clone = clonedDocument.querySelector(".resume");
          if (!clone) return;

          clone.style.background = "#ffffff";
          clone.style.color = "#202522";

          clone.querySelectorAll("*").forEach((element) => {
            element.style.backgroundImage = "none";
            element.style.boxShadow = "none";
            element.style.textShadow = "none";

            const computed = clonedDocument.defaultView
              ? clonedDocument.defaultView.getComputedStyle(element)
              : null;

            if (!computed) return;

            const safeColor = (value) => {
              if (
                !value ||
                /oklch|oklab|lch|lab|hwb|color-mix|light-dark|var\(/i.test(
                  value,
                )
              ) {
                return null;
              }
              return value;
            };

            const color = safeColor(computed.color);
            const background = safeColor(computed.backgroundColor);

            if (color) element.style.color = color;
            if (background) element.style.backgroundColor = background;
          });
        },
      });

      const capturedLinkRects = captureClone
        ? Array.from(captureClone.querySelectorAll("a[href]")).map((link) => {
            const rect = link.getBoundingClientRect();
            return { href: link.href, rect };
          })
        : [];

      const pdf = new jsPDF({
        orientation: "portrait",
        unit: "pt",
        format: "letter",
        compress: true,
      });

      const marginX = 18;
      const marginY = 8;
      const printableWidth = 612 - marginX * 2;
      const printableHeight = 792 - marginY * 2;
      const canvasRatio = canvas.width / canvas.height;

      let imageWidth = printableWidth;
      let imageHeight = imageWidth / canvasRatio;

      if (imageHeight > printableHeight) {
        imageHeight = printableHeight;
        imageWidth = imageHeight * canvasRatio;
      }

      pdf.addImage(
        canvas.toDataURL("image/jpeg", 0.92),
        "JPEG",
        marginX + (printableWidth - imageWidth) / 2,
        marginY + (printableHeight - imageHeight) / 2,
        imageWidth,
        imageHeight,
        undefined,
        "FAST",
      );

      if (capturedLinkRects.length > 0) {
        const scaleX = imageWidth / canvas.width;
        const scaleY = imageHeight / canvas.height;

        capturedLinkRects.forEach(({ href, rect }) => {
          if (!href) return;

          const x =
            marginX + (printableWidth - imageWidth) / 2 + rect.left * scaleX;
          const y =
            marginY + (printableHeight - imageHeight) / 2 + rect.top * scaleY;
          const width = rect.width * scaleX;
          const height = rect.height * scaleY;

          pdf.link(x, y, width, height, { url: href });
        });
      }

      pdf.save("Dan_Musser-Resume.pdf");
    } catch (error) {
      setPdfError("The resume PDF could not be generated. Please try again.");
      console.error(error);
    } finally {
      captureClone?.remove();
      setIsGenerating(false);
    }
  };

  const formattedPhone = showPhone
    ? `(${phoneValue.slice(0, 3)}) ${phoneValue.slice(3, 6)}-${phoneValue.slice(6)}`
    : "Reveal phone";

  const formattedEmail = showEmail ? emailValue : "Reveal email";

  return (
    <section
      ref={resumeRef}
      className="container py-12 resume"
      aria-labelledby="resume-heading"
    >
      <header className="resume-header">
        <h1 id="resume-heading" className="fs-4xl fw-bold mb-3">
          Dan Musser
        </h1>

        <p className="resume-summary mb-4">
          Product leader with 10+ years of experience connecting business
          strategy, operational expertise, and technology to deliver measurable
          business results. Experienced in enterprise product management,
          warehouse operations, technical delivery, and cross-functional
          leadership.
        </p>

        <ul
          className="resume-contact-list list-unstyled d-flex flex-wrap align-items-center gap-3 mb-4"
          aria-label="Contact information"
        >
          <li>
            <span className="d-inline-flex align-items-center gap-2">
              <i className="bi bi-geo-alt-fill" aria-hidden="true"></i>
              Minneapolis, MN
            </span>
          </li>

          <li>
            {showPhone ? (
              <a
                className="d-inline-flex align-items-center gap-2"
                href={`tel:+1${phoneValue}`}
              >
                <i className="bi bi-telephone-fill" aria-hidden="true"></i>
                {formattedPhone}
              </a>
            ) : (
              <button
                type="button"
                className="btn btn-link p-0 border-0 text-decoration-none d-inline-flex align-items-center gap-2"
                onClick={revealPhone}
                aria-label="Reveal phone number"
              >
                <i className="bi bi-telephone-fill" aria-hidden="true"></i>
                Reveal phone
              </button>
            )}
          </li>

          <li>
            {showEmail ? (
              <a
                className="d-inline-flex align-items-center gap-2"
                href={`mailto:${emailValue}`}
              >
                <i className="bi bi-envelope-fill" aria-hidden="true"></i>
                {formattedEmail}
              </a>
            ) : (
              <button
                type="button"
                className="btn btn-link p-0 border-0 text-decoration-none d-inline-flex align-items-center gap-2"
                onClick={revealEmail}
                aria-label="Reveal email address"
              >
                <i className="bi bi-envelope-fill" aria-hidden="true"></i>
                Reveal email
              </button>
            )}
          </li>

          <li>
            <a
              className="d-inline-flex align-items-center gap-2"
              href="https://www.linkedin.com/in/musserdn/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <i
                className="bi bi-linkedin brand-linkedin"
                aria-hidden="true"
              ></i>
              /musserdn
            </a>
          </li>
        </ul>

        <button
          type="button"
          className="btn-solid theme-primary text-decoration-none d-inline-flex resume-download"
          onClick={downloadPdf}
          disabled={isGenerating}
        >
          {isGenerating ? (
            <i className="bi bi-arrow-repeat me-2" aria-hidden="true"></i>
          ) : (
            <i className="bi bi-download me-2" aria-hidden="true"></i>
          )}
          {isGenerating ? "Generating…" : "Download Resume"}
        </button>

        {pdfError && (
          <p className="fg-secondary small mt-3 mb-0" role="alert">
            {pdfError}
          </p>
        )}
      </header>

      <div className="row g-8">
        <aside className="col-12 lg:col-4">
          <section className="resume-section">
            <h2 className="h5 fw-bold mb-3">Core Capabilities</h2>

            <ul className="list-unstyled d-flex flex-wrap gap-2 mb-0">
              {[
                "Product Strategy",
                "Product Management",
                "Product Operations",
                "Warehouse Management",
                "Inventory Management",
                "Operational Excellence",
                "Stakeholder Management",
                "Cross-Functional Leadership",
                "Data-Driven Decision Making",
                "Technical Delivery",
                "Process Improvement",
                "Agile Product Development",
              ].map((skill) => (
                <li className="resume-skill" key={skill}>
                  {skill}
                </li>
              ))}
            </ul>
          </section>

          <section className="resume-section">
            <h2 className="h5 fw-bold mb-3">Technology</h2>

            <ul className="list-unstyled d-flex flex-wrap gap-2 mb-0">
              {[
                "SAP",
                "Warehouse Management Systems",
                "SQL",
                "Microservices",
                "REST APIs",
                "Insomnia",
                "Jira",
                "Confluence",
                "Kibana",
                "Grafana",
                "ServiceNow",
                "Maximo",
                "Workday",
                "Smartsheet",
                "UI/UX",
                "Product Analytics",
                "Product Health Metrics",
              ].map((skill) => (
                <li className="resume-skill" key={skill}>
                  {skill}
                </li>
              ))}
            </ul>
          </section>

          <section className="resume-section">
            <h2 className="h5 fw-bold mb-3">Certifications</h2>

            <p className="mb-2">
              <a
                href="https://mitsloan.credential.getsmarter.com/a0c3f252-df46-4c1c-ab22-cf5749da7266#acc.Uum6WHdZ"
                target="_blank"
                rel="noopener noreferrer"
              >
                AI: Implications for Business Strategy
              </a>
              <span className="d-block fg-secondary small">
                MIT Sloan Executive Education
              </span>
            </p>

            <p className="mb-2">
              <a
                href="https://www.credly.com/badges/cf6388c3-fed0-4f1a-94f1-77c858766fc3"
                target="_blank"
                rel="noopener noreferrer"
              >
                Full Stack Web Development Certificate
              </a>
              <span className="d-block fg-secondary small">
                University of Minnesota
              </span>
            </p>

            <p className="mb-2">
              <a
                href="https://www.credly.com/badges/8317fb20-c2bd-4c3b-a223-346024242892/public_url"
                target="_blank"
                rel="noopener noreferrer"
              >
                Certified Professional in Agile Product Ownership
              </a>
              <span className="d-block fg-secondary small">ICAgile</span>
            </p>

            <p className="mb-0">
              <a
                href="https://bcert.me/veqijqelh"
                target="_blank"
                rel="noopener noreferrer"
              >
                Certified Scrum Product Owner (CSPO)
              </a>
              <span className="d-block fg-secondary small">Scrum Alliance</span>
            </p>
          </section>

          <section className="resume-section">
            <h2 className="h5 fw-bold mb-3">Education</h2>

            <div className="mb-4">
              <h3 className="h6 fw-bold mb-1">Master of Public Health</h3>
              <p className="mb-1">Environmental Health Sciences</p>
              <p className="fg-secondary small mb-1">
                University of Minnesota, Twin Cities
              </p>
              <p className="fg-secondary small mb-0">GPA: 3.9 / 4.0</p>
            </div>

            <div>
              <h3 className="h6 fw-bold mb-1">Bachelor of Science</h3>
              <p className="mb-1">Chemical Engineering</p>
              <p className="fg-secondary small mb-1">
                University of Minnesota Duluth
              </p>
              <p className="fg-secondary small mb-0">GPA: 3.2 / 4.0</p>
            </div>
          </section>
        </aside>

        <div className="col-12 lg:col-8">
          <section className="resume-section professional-experience">
            <h2 className="h4 fw-bold mb-4">Professional Experience</h2>

            <article className="resume-accent mb-8">
              <p className="resume-label mb-1">Target</p>

              <h3 className="h5 fw-bold mb-1">
                Senior Product Manager, Warehouse Management
              </h3>

              <p className="resume-date mb-3">April 2022 - Present</p>

              <ul className="mb-0">
                <li className="mb-2">
                  Lead product initiatives focused on inventory location
                  accuracy, operational efficiency, and warehouse safety.
                </li>
                <li className="mb-2">
                  Improve inventory audit processes through automated and
                  investigative approaches that help teams identify and correct
                  inventory discrepancies.
                </li>
                <li className="mb-2">
                  Partner with business stakeholders and engineering teams to
                  define problems, prioritize opportunities, and deliver
                  scalable product solutions.
                </li>
                <li className="mb-2">
                  Enable better visibility into warehouse space, capacity, and
                  utilization through data and product capabilities.
                </li>
                <li className="mb-2">
                  Use data analysis and product health measures to evaluate
                  outcomes, identify improvement opportunities, and guide
                  prioritization.
                </li>
                <li>
                  Support legacy system deprecation and technical improvements
                  that reduce operational risk, incidents, and recovery effort.
                </li>
              </ul>
            </article>

            <article className="resume-accent mb-8">
              <p className="resume-label mb-1">Target</p>

              <h3 className="h5 fw-bold mb-1">
                Lead Business Partner, Assets Protection Technology
              </h3>

              <p className="resume-date mb-3">June 2019 - April 2022</p>

              <ul className="mb-0">
                <li className="mb-2">
                  Led technology initiatives supporting assets protection,
                  shortage reduction, operational safety, and store security.
                </li>
                <li className="mb-2">
                  Developed camera replacement strategies across a portfolio of
                  approximately 160,000 cameras.
                </li>
                <li className="mb-2">
                  Supported video technology capabilities for guest counting and
                  real-time camera-based safety alerts.
                </li>
                <li className="mb-2">
                  Partnered across business and technology teams to improve
                  technology reliability, reduce downtime, and align investments
                  with operational needs.
                </li>
                <li>
                  Supported access-control capabilities and technology
                  initiatives for Drive Up operations.
                </li>
              </ul>
            </article>

            <article className="resume-accent mb-8">
              <p className="resume-label mb-1">Target</p>

              <h3 className="h5 fw-bold mb-1">
                Senior Program Owner, Property Management
              </h3>

              <p className="resume-date mb-3">August 2014 - June 2019</p>

              <ul className="mb-0">
                <li className="mb-2">
                  Managed asset lifecycle strategies and property technology and
                  maintenance initiatives across a large retail environment.
                </li>
                <li className="mb-2">
                  Supported a capital investment program exceeding $30 million.
                </li>
                <li className="mb-2">
                  Used data analysis and predictive modeling to identify
                  equipment failure risks and improve preventative maintenance
                  decisions.
                </li>
                <li className="mb-2">
                  Managed vendor performance and supported sourcing decisions to
                  improve service delivery and operational outcomes.
                </li>
                <li>
                  Coordinated cross-functional partners to connect business
                  needs, investment priorities, and execution.
                </li>
              </ul>
            </article>

            <article className="resume-accent">
              <p className="resume-label mb-1">Earlier Career</p>

              <h3 className="h5 fw-bold mb-1">Environmental Engineering</h3>

              <p className="resume-date mb-3">Bay West | 7 years</p>

              <p className="mb-0">
                Built an analytical and systems-oriented foundation through
                environmental engineering work before transitioning into
                enterprise operations, technology, and product leadership.
              </p>
            </article>
          </section>
        </div>
      </div>

      <section className="resume-section leadership-approach mt-8">
        <h2 className="h4 fw-bold mb-3">Leadership Approach</h2>

        <p className="mb-0">
          I start with the problem, use data to inform decisions, and make
          trade-offs explicit. I bring business and engineering partners
          together around clear priorities, practical solutions, and measurable
          outcomes. My combination of operational experience and technical
          fluency helps me connect strategic direction with execution in complex
          enterprise environments.
        </p>
      </section>
    </section>
  );
}
