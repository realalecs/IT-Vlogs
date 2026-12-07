import { useEffect, useRef, useState } from "react";
import { api, mediaUrl } from "../api.js";
import { useAuth } from "../context/authContext.js";
import { plural, timeAgo } from "../format.js";
import Modal from "./Modal.jsx";
import LikeButton from "./LikeButton.jsx";
import "./VlogDetailModal.css";

/** Figma "pagina de vlog cand apesi pe vlog". Counts a view each time it opens. */
export default function VlogDetailModal({ vlog, onClose, onChange, onDeleted }) {
  const { user, isAdmin } = useAuth();
  const counted = useRef(null);
  const [confirming, setConfirming] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState("");

  const id = vlog._id;
  useEffect(() => {
    if (counted.current === id) return; // StrictMode runs effects twice in dev
    counted.current = id;
    api(`/api/vlogs/${id}/view`, { method: "POST" })
      .then((r) => onChange(id, { views: r.views }))
      .catch(() => {});
  }, [id, onChange]);

  const isOwner = user && vlog.author?._id === user._id;
  const canDelete = isOwner || isAdmin;

  async function handleDelete() {
    setDeleting(true);
    setError("");
    try {
      await api(`/api/vlogs/${id}`, { method: "DELETE" });
      onDeleted(id);
      onClose();
    } catch (e) {
      setError(e.message);
      setDeleting(false);
    }
  }

  return (
    <Modal onClose={onClose} className="vdetail" labelledBy="vdetail-title">
      <div className="vdetail__player">
        <video src={mediaUrl(vlog.videoUrl)} controls autoPlay playsInline />
      </div>

      <div className="vdetail__head">
        <div className="vdetail__info">
          <h2 id="vdetail-title" className="vdetail__title">
            {vlog.title}
          </h2>
          <div className="vdetail__meta">
            <span>{plural(vlog.views, "view", "views")}</span>
            <span>{timeAgo(vlog.createdAt)}</span>
            {vlog.author?.name && <span>by {vlog.author.name}</span>}
            {vlog.tags.length > 0 && (
              <span className="vdetail__tags">
                Tags:
                {vlog.tags.map((t) => (
                  <span key={t} className="chip">
                    {t}
                  </span>
                ))}
              </span>
            )}
          </div>
        </div>
        <LikeButton vlog={vlog} size="lg" onChange={(c) => onChange(id, c)} />
      </div>

      <p className="vdetail__desc">{vlog.description}</p>

      {/* Comments are design-only for now (no backend) */}
      <div className="vdetail__comments">
        <p>0 Comments</p>
        <input type="text" placeholder="Leave a comment..." disabled aria-label="Comentariile vor fi disponibile in curand" title="In curand" />
      </div>

      {canDelete && (
        <div className="vdetail__admin">
          {error && (
            <p className="form-msg form-msg--error" role="alert">
              {error}
            </p>
          )}
          {confirming ? (
            <>
              <span>Sigur stergi acest vlog{!isOwner ? " (ca admin)" : ""}?</span>
              <button type="button" className="btn btn--danger btn--sm" onClick={handleDelete} disabled={deleting}>
                {deleting ? "Se sterge..." : "Da, sterge"}
              </button>
              <button type="button" className="btn btn--sm" onClick={() => setConfirming(false)} disabled={deleting}>
                Anuleaza
              </button>
            </>
          ) : (
            <button type="button" className="btn btn--sm" onClick={() => setConfirming(true)}>
              {isOwner ? "Delete video" : "Delete (admin)"}
            </button>
          )}
        </div>
      )}
    </Modal>
  );
}
