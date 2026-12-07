import { useRef, useState } from "react";
import { api, mediaUrl, upload } from "../api.js";
import Modal from "./Modal.jsx";
import { LabeledField } from "./TextInput.jsx";
import { PaperclipIcon } from "./Icons.jsx";
import "./CreateVlogModal.css";

const MAX_MB = 200;

/**
 * Figma "mod adaugare vlog". Create (with a video file) or edit (title/description/tags only).
 * Calls onSaved(vlog) and closes on success.
 */
export default function CreateVlogModal({ vlog: editing, onClose, onSaved }) {
  const isEdit = Boolean(editing);
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null); // blob URL of the picked file
  const [dragOver, setDragOver] = useState(false);
  const [title, setTitle] = useState(editing?.title || "");
  const [description, setDescription] = useState(editing?.description || "");
  const [tags, setTags] = useState(editing?.tags.join(", ") || "");
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState("");
  const [progress, setProgress] = useState(null);
  const [saving, setSaving] = useState(false);
  const fileInput = useRef(null);


  function pickFile(f) {
    if (!f) return;
    if (!f.type.startsWith("video/")) {
      setErrors((e) => ({ ...e, video: "Alege un fisier video (mp4, webm, mov...)" }));
      return;
    }
    if (f.size > MAX_MB * 1024 * 1024) {
      setErrors((e) => ({ ...e, video: `Video-ul depaseste ${MAX_MB} MB` }));
      return;
    }
    setErrors((e) => ({ ...e, video: undefined }));
    setFile(f);
    if (preview) URL.revokeObjectURL(preview);
    setPreview(URL.createObjectURL(f));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setFormError("");
    const found = {};
    if (!isEdit && !file) found.video = "Incarca un video";
    if (!title.trim()) found.title = "Titlul este obligatoriu";
    if (!description.trim()) found.description = "Descrierea este obligatorie";
    setErrors(found);
    if (Object.keys(found).length) return;

    setSaving(true);
    try {
      let res;
      if (isEdit) {
        res = await api(`/api/vlogs/${editing._id}`, { method: "PATCH", body: { title, description, tags } });
      } else {
        const fd = new FormData();
        fd.append("title", title);
        fd.append("description", description);
        fd.append("tags", tags);
        fd.append("video", file);
        setProgress(0);
        res = await upload("/api/vlogs", fd, { onProgress: setProgress });
      }
      onSaved(res.vlog);
      onClose();
    } catch (err) {
      setErrors(err.errors || {});
      setFormError(err.message);
      setSaving(false);
      setProgress(null);
    }
  }

  const videoSrc = preview || (isEdit ? mediaUrl(editing.videoUrl) : null);

  return (
    <Modal onClose={saving ? () => {} : onClose} className="vform" title={isEdit ? "Editeaza vlog" : "Posteaza un vlog"}>
      <form className="vform__grid" onSubmit={handleSubmit} noValidate>
        <div
          className={"vform__drop" + (dragOver ? " is-over" : "") + (errors.video ? " has-error" : "")}
          onDragOver={(e) => {
            if (isEdit) return;
            e.preventDefault();
            setDragOver(true);
          }}
          onDragLeave={() => setDragOver(false)}
          onDrop={(e) => {
            if (isEdit) return;
            e.preventDefault();
            setDragOver(false);
            pickFile(e.dataTransfer.files[0]);
          }}
        >
          {videoSrc && <video src={videoSrc} controls playsInline className="vform__preview" />}
          {!isEdit && (
            <>
              <input
                ref={fileInput}
                type="file"
                accept="video/*"
                className="sr-only"
                id="vform-file"
                onChange={(e) => pickFile(e.target.files[0])}
              />
              <label htmlFor="vform-file" className="vform__upload">
                <PaperclipIcon />
                {file ? "Schimba video" : "Upload video"}
              </label>
              {file && <span className="vform__filename">{file.name}</span>}
            </>
          )}
          {isEdit && <span className="vform__filename">Video-ul nu poate fi schimbat.</span>}
          {errors.video && (
            <p className="tinput__error" role="alert">
              {errors.video}
            </p>
          )}
        </div>

        <div className="vform__fields">
          <LabeledField label="Video name:" value={title} maxLength={120} error={errors.title} onChange={(e) => setTitle(e.target.value)} />
          <LabeledField
            label="Description:"
            multiline
            rows={2}
            maxLength={2000}
            value={description}
            error={errors.description}
            onChange={(e) => setDescription(e.target.value)}
          />
          <LabeledField label="Tags:" value={tags} placeholder="it, sport, sedinta" onChange={(e) => setTags(e.target.value)} />

          {formError && (
            <p className="form-msg form-msg--error" role="alert">
              {formError}
            </p>
          )}
          {progress !== null && (
            <div className="vform__progress" role="progressbar" aria-valuenow={Math.round(progress * 100)} aria-valuemin={0} aria-valuemax={100}>
              <span style={{ width: `${progress * 100}%` }} />
            </div>
          )}

          <button type="submit" className="btn btn--lg vform__submit" disabled={saving}>
            {saving ? (isEdit ? "Se salveaza..." : `Se incarca ${Math.round((progress || 0) * 100)}%`) : isEdit ? "Save changes" : "Post vlog"}
          </button>
        </div>
      </form>
    </Modal>
  );
}
