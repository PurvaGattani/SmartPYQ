import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  X,
  Download,
  ZoomIn,
  ZoomOut,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Minimize2,
  BrainCircuit,
  FileText,
  ExternalLink
} from "lucide-react";
import "./PdfViewerModal.css";

function PdfViewerModal({ paper, onClose }) {
  const [page, setPage] = useState(1);
  const [zoom, setZoom] = useState(100);
  const [fullscreen, setFullscreen] = useState(false);

  const totalPages = paper?.pages || 1;

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  // Prevent the page behind the modal from scrolling while it is open.
  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  if (!paper) return null;

  const pdfSrc = `${paper.pdfUrl}#page=${page}&zoom=${zoom}`;
  const askPrompt = encodeURIComponent(
    `Help me prepare important concepts and exam answers for ${paper.subject} (${paper.code}).`
  );

  return (
    <div
      className="pdf-modal-backdrop"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`${paper.subject} PDF preview`}
    >
      <div
        className={`pdf-modal-container ${fullscreen ? "fullscreen" : ""}`}
        onClick={(e) => e.stopPropagation()}
      >
        <header className="pdf-modal-header">
          <div className="pdf-modal-title-group">
            <div className="pdf-modal-icon">
              <FileText size={20} />
            </div>
            <div>
              <div className="pdf-modal-title-row">
                <h3>{paper.subject}</h3>
                {paper.isDemo && (
                  <span className="pdf-demo-pill">DEMO SAMPLE</span>
                )}
              </div>
              <p className="pdf-modal-meta">
                {paper.code} · {paper.course} · {paper.department} · Semester{" "}
                {paper.semester} · {paper.exam} · {paper.year}
              </p>
            </div>
          </div>

          <div className="pdf-modal-actions">
            <Link
              to={`/assistant?prompt=${askPrompt}`}
              className="pdf-tool-btn primary-ghost"
            >
              <BrainCircuit size={15} />
              <span>Ask AI</span>
            </Link>

            <a
              href={paper.pdfUrl}
              download={`${paper.code}-${paper.subject.replace(/\s+/g, "_")}-${paper.year}.pdf`}
              className="pdf-tool-btn primary-solid"
            >
              <Download size={15} />
              <span>Download</span>
            </a>

            <a
              href={paper.pdfUrl}
              target="_blank"
              rel="noreferrer"
              className="pdf-tool-btn"
              title="Open PDF in new tab"
            >
              <ExternalLink size={15} />
            </a>

            <button
              type="button"
              className="pdf-tool-btn"
              onClick={() => setFullscreen((prev) => !prev)}
              title={fullscreen ? "Exit fullscreen" : "Fullscreen view"}
              aria-label={fullscreen ? "Exit fullscreen" : "Fullscreen view"}
            >
              {fullscreen ? <Minimize2 size={15} /> : <Maximize2 size={15} />}
            </button>

            <button
              type="button"
              className="pdf-tool-btn close-btn"
              onClick={onClose}
              title="Close viewer"
              aria-label="Close viewer"
            >
              <X size={17} />
            </button>
          </div>
        </header>

        <div className="pdf-toolbar">
          <div className="pdf-toolbar-group">
            <button
              type="button"
              className="pdf-control-btn"
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page <= 1}
              aria-label="Previous page"
            >
              <ChevronLeft size={15} />
            </button>
            <span className="pdf-control-readout">
              Page {page} of {totalPages}
            </span>
            <button
              type="button"
              className="pdf-control-btn"
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              disabled={page >= totalPages}
              aria-label="Next page"
            >
              <ChevronRight size={15} />
            </button>
          </div>

          <div className="pdf-toolbar-group">
            <button
              type="button"
              className="pdf-control-btn"
              onClick={() => setZoom((z) => Math.max(50, z - 25))}
              disabled={zoom <= 50}
              aria-label="Zoom out"
            >
              <ZoomOut size={15} />
            </button>
            <span className="pdf-control-readout">{zoom}%</span>
            <button
              type="button"
              className="pdf-control-btn"
              onClick={() => setZoom((z) => Math.min(200, z + 25))}
              disabled={zoom >= 200}
              aria-label="Zoom in"
            >
              <ZoomIn size={15} />
            </button>
          </div>
        </div>

        <div className="pdf-viewer-frame-wrap">
          <iframe
            key={pdfSrc}
            src={pdfSrc}
            title={`${paper.subject} (${paper.year})`}
            className="pdf-viewer-iframe"
          />
        </div>
      </div>
    </div>
  );
}

export default PdfViewerModal;
