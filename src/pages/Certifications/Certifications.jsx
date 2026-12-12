import React, { useState } from "react";
import { FiAward, FiMaximize2, FiX } from "react-icons/fi";
import "./Certifications.css";

const CERTIFICATIONS = [
  {
    id: "gfg-openai-codex",
    title: "Build with Codex — Certificate of Completion",
    issuer: "OpenAI × GeeksforGeeks",
    image: "/codex-certificate.jpg",
    description:
      "Participated in the Build with Codex program organized by GeeksforGeeks in collaboration with OpenAI, successfully building a practical project using Codex and modern AI-assisted development workflows.",
    tags: ["OpenAI Codex", "AI-Assisted Coding", "Project Building", "GeeksforGeeks"],
  },
];

const Certifications = () => {
  const [previewCert, setPreviewCert] = useState(null);

  return (
    <section className="certifications-section reveal" id="certifications">
      <div className="section-header">
        <span className="section-eyebrow">Achievements &amp; Credentials</span>
        <h2 className="section-title">Certifications</h2>
        <hr className="section-divider" />
        <p className="section-subtitle">
          Verified technical programs and hands-on workshops completed.
        </p>
      </div>

      <div className="row justify-content-center">
        <div className="col-lg-10">
          {CERTIFICATIONS.map((cert) => (
            <article key={cert.id} className="cert-card">
              <div className="row align-items-center g-4">
                <div className="col-md-5">
                  <button
                    type="button"
                    className="cert-image-btn"
                    onClick={() => setPreviewCert(cert)}
                    title="Click to view full certificate"
                  >
                    <img src={cert.image} alt={cert.title} />
                    <span className="cert-zoom-hint">
                      <FiMaximize2 size={13} /> View
                    </span>
                  </button>
                </div>

                <div className="col-md-7 cert-body">
                  <div className="cert-issuer">
                    <FiAward size={15} />
                    <span>{cert.issuer}</span>
                  </div>
                  <h3 className="cert-title">{cert.title}</h3>
                  <p className="cert-desc">{cert.description}</p>
                  <div className="cert-tags">
                    {cert.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {previewCert && (
        <div
          className="cert-modal-backdrop"
          onClick={() => setPreviewCert(null)}
          role="dialog"
          aria-modal="true"
          aria-label={previewCert.title}
        >
          <div className="cert-modal-box" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="cert-modal-close"
              onClick={() => setPreviewCert(null)}
              aria-label="Close certificate preview"
            >
              <FiX size={20} />
            </button>
            <img src={previewCert.image} alt={previewCert.title} />
          </div>
        </div>
      )}
    </section>
  );
};

export default Certifications;
