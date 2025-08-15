import html2pdf from "html2pdf.js";

const exportToPDF = (htmlContent, margin = 40, header = "", footer = "") => {
  const container = document.querySelector(".editor-wrapper");

  if (!container) {
    alert("Editor content not found!");
    return;
  }

  const clone = container.cloneNode(true);

  clone
    .querySelectorAll(".ProseMirror-selectednode, .ProseMirror-cursor")
    .forEach((el) => el.remove());

  const pdfWrapper = document.createElement("div");
  pdfWrapper.style.background = "white";
  pdfWrapper.style.padding = `${margin}px`;
  pdfWrapper.appendChild(clone);

  const opt = {
    margin: 0,
    filename: "document.pdf",
    image: { type: "jpeg", quality: 0.98 },
    html2canvas: { scale: 2, logging: false, scrollY: 0 },
    jsPDF: { unit: "pt", format: "a4", orientation: "portrait" },
    pagebreak: { mode: ["css", "legacy"] },
  };

  html2pdf()
    .set(opt)
    .from(pdfWrapper)
    .save()
    .catch((e) => console.error("PDF Export Error:", e));
};

export default exportToPDF;
