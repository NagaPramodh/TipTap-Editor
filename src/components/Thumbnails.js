import React, { useEffect, useState, useRef } from "react";
import "./Thumbnails.css";
export default function Thumbnails() {
  const [pageCount, setPageCount] = useState(0);
  const [pagesHTML, setPagesHTML] = useState([]);
  const containerRef = useRef(null);

  useEffect(() => {
    const updatePages = () => {
      const pages = document.querySelectorAll(".page");
      setPageCount(pages.length);
      const htmls = Array.from(pages).map((page) => page.outerHTML);
      setPagesHTML(htmls);
    };

    updatePages();

    const observer = new MutationObserver(updatePages);
    const editorEl = document.querySelector(".editor-wrapper");
    if (editorEl) {
      observer.observe(editorEl, { childList: true, subtree: true });
    }
    return () => observer.disconnect();
  }, []);

  const scrollToPage = (index) => {
    const pages = document.querySelectorAll(".page");
    if (pages[index]) {
      pages[index].scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="thumbnails" ref={containerRef}>
      {pageCount === 0 && <div>No pages yet</div>}
      {pagesHTML.map((html, idx) => (
        <div
          key={idx}
          className="page-thumb-wrapper"
          onClick={() => scrollToPage(idx)}
          title={`Go to page ${idx + 1}`}
        >
          <div className="page-thumb" dangerouslySetInnerHTML={{ __html: html }} />
        </div>
      ))}
    </div>
  );
}
