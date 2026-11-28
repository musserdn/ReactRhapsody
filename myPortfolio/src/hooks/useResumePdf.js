import { useState } from "react";

export default function useResumePdf(resumeRef, phoneValue, emailValue) {
  const [isGenerating, setIsGenerating] = useState(false);
  const [pdfError, setPdfError] = useState("");

  const downloadPdf = async () => {
    /* v8 ignore next */
    if (!resumeRef.current) return;

    setIsGenerating(true);
    setPdfError("");
    let captureClone = null;

    try {
      const [{ default: html2canvasPro }, { jsPDF }] = await Promise.all([
        import("html2canvas-pro"),
        import("jspdf"),
      ]);
      captureClone = resumeRef.current.cloneNode(true);
      Object.assign(captureClone.style, {
        position: "absolute", left: "-10000px", top: "0", width: "1200px",
        maxWidth: "1200px", padding: "0", margin: "0", background: "#ffffff",
      });
      captureClone.querySelectorAll(".resume-download").forEach((element) => element.remove());

      const pdfPhone = `(${phoneValue.slice(0, 3)}) ${phoneValue.slice(3, 6)}-${phoneValue.slice(6)}`;
      captureClone.querySelectorAll(".resume-contact-list button").forEach((element) => {
        const label = element.getAttribute("aria-label");
        const href = label === "Reveal phone number" ? `tel:+1${phoneValue}` : label === "Reveal email address" ? `mailto:${emailValue}` : undefined;
        const text = label === "Reveal phone number" ? pdfPhone : label === "Reveal email address" ? emailValue : undefined;
        if (href) {
          const link = document.createElement("a");
          link.href = href;
          link.className = "d-inline-flex align-items-center gap-2";
          const icon = document.createElement("i");
          icon.className = href.startsWith("tel:") ? "bi bi-telephone-fill" : "bi bi-envelope-fill";
          icon.setAttribute("aria-hidden", "true");
          link.append(icon, document.createTextNode(text));
          element.replaceWith(link);
        }
      });

      const capturedHeader = captureClone.querySelector(".resume-header");
      Object.assign(capturedHeader.style, { width: "100%", maxWidth: "100%", margin: "0 0 12px", padding: "0 0 12px" });
      const capturedSummary = captureClone.querySelector(".resume-summary");
      Object.assign(capturedSummary.style, { maxWidth: "100%", marginBottom: "0" });
      const capturedRow = captureClone.querySelector(".row.g-8");
      Object.assign(capturedRow.style, { display: "grid", gridTemplateColumns: "32% 64%", columnGap: "4%", alignItems: "start", width: "100%", margin: "0" });
      capturedRow.querySelectorAll(".col-12").forEach((column) => Object.assign(column.style, { width: "100%", maxWidth: "100%", padding: "0", margin: "0", minWidth: "0" }));
      const capturedLeadership = Array.from(captureClone.querySelectorAll(".resume-section")).find((section) => section.textContent?.includes("Leadership Approach"));
      if (capturedLeadership) Object.assign(capturedLeadership.style, { width: "100%", maxWidth: "100%", margin: "8px 0 0", padding: "8px 0 0" });

      document.body.appendChild(captureClone);
      const canvas = await html2canvasPro(captureClone, {
        backgroundColor: "#ffffff", scale: 2, useCORS: true, logging: false, windowWidth: 1200,
        onclone: (clonedDocument) => {
          const printStyle = clonedDocument.createElement("style");
          printStyle.textContent = ".resume, .resume * { box-shadow: none !important; text-shadow: none !important; } .resume { background: #ffffff !important; color: #202522 !important; } .resume-download { display: none !important; } .resume-header, .resume-summary { max-width: 100% !important; }";
          clonedDocument.head.appendChild(printStyle);
        },
      });
      const capturedLinkRects = Array.from(captureClone.querySelectorAll("a[href]")).map((link) => ({ href: link.href, rect: link.getBoundingClientRect() }));
      const pdf = new jsPDF({ orientation: "portrait", unit: "pt", format: "letter", compress: true });
      const marginX = 18, marginY = 8, printableWidth = 612 - marginX * 2, printableHeight = 792 - marginY * 2, canvasRatio = canvas.width / canvas.height;
      let imageWidth = printableWidth;
      let imageHeight = imageWidth / canvasRatio;
      if (imageHeight > printableHeight) { imageHeight = printableHeight; imageWidth = imageHeight * canvasRatio; }
      const offsetX = marginX + (printableWidth - imageWidth) / 2;
      const offsetY = marginY + (printableHeight - imageHeight) / 2;
      pdf.addImage(canvas.toDataURL("image/jpeg", 0.92), "JPEG", offsetX, offsetY, imageWidth, imageHeight, undefined, "FAST");
      capturedLinkRects.forEach(({ href, rect }) => pdf.link(offsetX + rect.left * imageWidth / canvas.width, offsetY + rect.top * imageHeight / canvas.height, rect.width * imageWidth / canvas.width, rect.height * imageHeight / canvas.height, { url: href }));
      pdf.save("Dan_Musser-Resume.pdf");
    } catch (error) {
      setPdfError("The resume PDF could not be generated. Please try again.");
      console.error(error);
    } finally {
      captureClone?.remove();
      setIsGenerating(false);
    }
  };

  return { downloadPdf, isGenerating, pdfError };
}
