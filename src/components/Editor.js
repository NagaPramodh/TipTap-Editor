import React, { useRef } from "react";
import "./Editor.css";
import { contentData } from "../ContentData";

export default function Editor({
  headerText = "My Header",
  footerText = "Page {page}",
  margin = 40,
  zoom = 1,
  watermarkText = "",
}) {
  const editorRef = useRef(null);

  const paragraphsArray = contentData
    .replace(/<\/p>\s*<p>/gi, "\n")
    .replace(/<\/?p>/gi, "")
    .split("\n")
    .map((p) => p.trim())
    .filter((p) => p.length > 0);

  const goToPage = (direction) => {
    const pages = document.querySelectorAll(".page");
    const currentScroll = editorRef.current.scrollTop;
    const pageHeight = pages[0]?.offsetHeight || 0;

    if (direction === "next") {
      editorRef.current.scrollTo({
        top: currentScroll + pageHeight,
        behavior: "smooth",
      });
    } else if (direction === "prev") {
      editorRef.current.scrollTo({
        top: currentScroll - pageHeight,
        behavior: "smooth",
      });
    }
  };

  const renderPages = () => {
    const pageSize = 20;
    const pages = [];

    for (let i = 0; i < paragraphsArray.length; i += pageSize) {
      pages.push(
        <div
          className="page"
          key={i}
          style={{
            margin: `${margin}px auto`,
            transform: `scale(${zoom})`,
            transformOrigin: "top center",
            position: "relative",
          }}
        >
          <div
            style={{
              fontWeight: "bold",
              paddingBottom: "10px",
              textAlign: "center",
              borderBottom: "1px solid #ccc",
            }}
          >
            {headerText}
          </div>
          <div style={{ padding: "10px" }}>
            {paragraphsArray.slice(i, i + pageSize).map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </div>
          <div
            style={{
              textAlign: "center",
              borderTop: "1px solid #ccc",
              paddingTop: "10px",
            }}
          >
            {footerText.replace("{page}", i / pageSize + 1)}
          </div>
          {watermarkText && <div className="watermark">{watermarkText}</div>}
        </div>
      );
    }
    return pages;
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%" }}>
      <div style={{ padding: "10px", background: "#f0f0f0" }}>
        <button onClick={() => goToPage("prev")}>⬅ Previous Page</button>
        <button onClick={() => goToPage("next")} style={{ marginLeft: "8px" }}>
          Next Page ➡
        </button>
      </div>
      <div
        ref={editorRef}
        style={{
          flex: 1,
          overflowY: "auto",
          padding: "20px",
          background: "#fafafa",
        }}
      >
        {renderPages()}
      </div>
    </div>
  );
}
