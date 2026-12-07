import { useState } from "react";
import { api, mediaUrl } from "../api.js";
import Modal from "./Modal.jsx";
import "./ManageVlogModal.css";

/** Figma "popup cand se apasa 3 puncte": preview + details + Delete video (+ Edit). */
export default function ManageVlogModal({ vlog, onClose, onEdit, onDeleted }) {
  const [confirming, setConfirming] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState("");

  async function handleDelete() {
    setDeleting(true);
    setError("");
    try {
      await api(`/api/vlogs/${vlog._id}`, { method: "DELETE" });
      onDeleted(vlog._id);
      onClose();
    } catch (e) {
      setError(e.message);
      setDeleting(false);
    }
  }

  return (
    <Modal onClose={onClose} className="vmanage" title={`Optiuni: ${vlog.title}`}>
      <div className="vmanage__grid">
        <div className="vmanage__preview">
          <video src={mediaUrl(vlog.videoUrl)} controls playsInline preload="metadata" />
        </div>
        <dl className="vmanage__details">
          <div>
            <dt>Video name:</dt>
            <dd>{vlog.title}</dd>
          </div>
          <div>
            <dt>Description:</dt>
            <dd>{vlog.description}</dd>
          </div>
          <div>
            <dt>Tags:</dt>
            <dd>{vlog.tags.length ? vlog.tags.join(", ") : "NONE"}</dd>
          </div>
        </dl>
      </div>

      {error && (
        <p className="form-msg form-msg--error" role="alert">
          {error}
        </p>
      )}

      <div className="vmanage__actions">
        {confirming ? (
          <>
            <span>Sigur stergi vlogul?</span>
            <button type="button" className="btn btn--danger" onClick={handleDelete} disabled={deleting}>
              {deleting ? "Se sterge..." : "Da, sterge"}
            </button>
            <button type="button" className="btn" onClick={() => setConfirming(false)} disabled={deleting}>
              Anuleaza
            </button>
          </>
        ) : (
          <>
            <button type="button" className="btn btn--ghost" onClick={() => onEdit(vlog)}>
              Edit video
            </button>
            <button type="button" className="btn vmanage__delete" onClick={() => setConfirming(true)}>
              Delete video
            </button>
          </>
        )}
      </div>
    </Modal>
  );
}
