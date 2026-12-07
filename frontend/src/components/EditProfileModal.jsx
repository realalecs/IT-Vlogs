import { useState } from "react";
import { mediaUrl, upload } from "../api.js";
import { useAuth } from "../context/authContext.js";
import { validName, validPhone } from "../validation.js";
import Modal from "./Modal.jsx";
import { LabeledField } from "./TextInput.jsx";
import { CameraIcon } from "./Icons.jsx";
import "./EditProfileModal.css";

export default function EditProfileModal({ onClose }) {
  const { user, setUser } = useAuth();
  const [name, setName] = useState(user.name);
  const [phone, setPhone] = useState(user.phone);
  const [avatar, setAvatar] = useState(null);
  const [preview, setPreview] = useState(null); // blob URL of the picked file
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState("");
  const [saving, setSaving] = useState(false);


  function pickAvatar(f) {
    if (!f) return;
    if (!f.type.startsWith("image/")) return setErrors((e) => ({ ...e, avatar: "Alege o imagine" }));
    if (f.size > 5 * 1024 * 1024) return setErrors((e) => ({ ...e, avatar: "Imaginea depaseste 5 MB" }));
    setErrors((e) => ({ ...e, avatar: undefined }));
    setAvatar(f);
    if (preview) URL.revokeObjectURL(preview);
    setPreview(URL.createObjectURL(f));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setFormError("");
    const found = {};
    const n = validName(name);
    const p = validPhone(phone);
    if (n) found.name = n;
    if (p) found.phone = p;
    setErrors(found);
    if (Object.keys(found).length) return;

    setSaving(true);
    try {
      const fd = new FormData();
      fd.append("name", name);
      fd.append("phone", phone);
      if (avatar) fd.append("avatar", avatar);
      const res = await upload("/api/users/me", fd, { method: "PATCH" });
      setUser(res.user);
      onClose();
    } catch (err) {
      setErrors(err.errors || {});
      setFormError(err.message);
      setSaving(false);
    }
  }

  const img = preview || mediaUrl(user.avatarUrl);

  return (
    <Modal onClose={onClose} className="eprofile" title="Edit Profile">
      <form onSubmit={handleSubmit} noValidate className="eprofile__form">
        <h2 className="eprofile__title">Edit Profile</h2>

        <input id="eprofile-avatar" type="file" accept="image/*" className="sr-only" onChange={(e) => pickAvatar(e.target.files[0])} />
        <label htmlFor="eprofile-avatar" className="eprofile__avatar" title="Schimba poza">
          {img ? <img src={img} alt="" /> : <CameraIcon />}
          <span className="eprofile__avatar-hint">Schimba poza</span>
        </label>
        {errors.avatar && (
          <p className="tinput__error" role="alert">
            {errors.avatar}
          </p>
        )}

        <LabeledField label="Name:" value={name} error={errors.name} onChange={(e) => setName(e.target.value)} autoComplete="name" />
        <LabeledField label="Telephone:" type="tel" value={phone} error={errors.phone} onChange={(e) => setPhone(e.target.value)} autoComplete="tel" />
        <div className="lfield eprofile__readonly">
          <span>E-mail:</span>
          <strong>{user.email}</strong>
        </div>

        {formError && (
          <p className="form-msg form-msg--error" role="alert">
            {formError}
          </p>
        )}
        <button type="submit" className="btn btn--lg" disabled={saving}>
          {saving ? "Se salveaza..." : "Save"}
        </button>
      </form>
    </Modal>
  );
}
