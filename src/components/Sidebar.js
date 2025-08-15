import React, { useState, useEffect } from "react";
import "./Sidebar.css";
export default function Sidebar({
  headerText,
  setHeaderText,
  footerText,
  setFooterText,
  margin,
  setMargin,
  watermarkText,
  setWatermarkText,
  zoom,
  setZoom,
  charCount,
  onExport,
  onImport,
}) {
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (evt) => {
      onImport(evt.target.result);
    };
    reader.readAsText(file);
  };

  return (
    <div className="sidebar">
      <h2>Document Settings</h2>

      <label>
        Header Text:
        <input
          type="text"
          value={headerText}
          onChange={(e) => setHeaderText(e.target.value)}
          placeholder="Enter header"
        />
      </label>

      <label>
        Footer Text:
        <input
          type="text"
          value={footerText}
          onChange={(e) => setFooterText(e.target.value)}
          placeholder="Enter footer (use {page})"
        />
      </label>

      <label>
        Margin (px):
        <input
          type="number"
          min="0"
          max="200"
          value={margin}
          onChange={(e) => setMargin(Number(e.target.value))}
        />
      </label>

      <label>
        Watermark Text:
        <input
          type="text"
          value={watermarkText}
          onChange={(e) => setWatermarkText(e.target.value)}
          placeholder="Watermark text"
        />
      </label>

      <label>
        Zoom:
        <input
          type="range"
          min="0.5"
          max="2"
          step="0.05"
          value={zoom}
          onChange={(e) => setZoom(Number(e.target.value))}
        />
        <div>{(zoom * 100).toFixed(0)}%</div>
      </label>

      <div className="char-count-display">
        Character Count: <strong>{charCount}</strong>
      </div>

      <button onClick={onExport} style={{ marginTop: 20, width: "100%" }}>
        Export as PDF
      </button>

      <label style={{ marginTop: 10, display: "block" }}>
        Import HTML:
        <input type="file" accept=".html,.txt" onChange={handleFileChange} />
      </label>
    </div>
  );
}
