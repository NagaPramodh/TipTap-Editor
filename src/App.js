import React, { useState } from "react";
import Editor from "./components/Editor";
import Sidebar from "./components/Sidebar";
import Thumbnails from "./components/Thumbnails";
import exportToPDF from "./components/ExportUtils";
import "./App.css";

function App() {
  const [headerText, setHeaderText] = useState("My Header");
  const [footerText, setFooterText] = useState("Page {page}");
  const [margin, setMargin] = useState(40);
  const [watermarkText, setWatermarkText] = useState("");
  const [zoom, setZoom] = useState(1);
  const [charCount, setCharCount] = useState(0);
  const [editorContent, setEditorContent] = useState("");

  const handleExport = () => {
    exportToPDF(editorContent, margin, headerText, footerText);
  };

  const handleImport = (html) => {
    alert("Import functionality to be wired to Editor");
  };

  return (
    <div className="app-layout">
      <Sidebar
        headerText={headerText}
        setHeaderText={setHeaderText}
        footerText={footerText}
        setFooterText={setFooterText}
        margin={margin}
        setMargin={setMargin}
        watermarkText={watermarkText}
        setWatermarkText={setWatermarkText}
        zoom={zoom}
        setZoom={setZoom}
        charCount={charCount}
        onExport={handleExport}
        onImport={handleImport}
      />
      <Editor
        zoom={zoom}
        margin={margin}
        watermarkText={watermarkText}
        headerText={headerText}
        footerText={footerText}
        onUpdateCharCount={setCharCount}
        onContentChange={setEditorContent}
      />
      <Thumbnails />
    </div>
  );
}

export default App;
