import { useEffect, useMemo, useState } from "react";
import { mediaUrl } from "../api.js";
import { useAuth } from "../context/authContext.js";
import useVlogList from "../hooks/useVlogList.js";
import { PageBackdrop } from "../components/Illustrations.jsx";
import VlogCard from "../components/VlogCard.jsx";
import FilterDropdown from "../components/FilterDropdown.jsx";
import CreateVlogModal from "../components/CreateVlogModal.jsx";
import ManageVlogModal from "../components/ManageVlogModal.jsx";
import VlogDetailModal from "../components/VlogDetailModal.jsx";
import EditProfileModal from "../components/EditProfileModal.jsx";
import { CameraIcon } from "../components/Icons.jsx";
import "./Profile.css";

export default function Profile() {
  const { user, refreshMe } = useAuth();
  const { vlogs, setVlogs, patch, remove } = useVlogList();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedTags, setSelectedTags] = useState([]);
  // which modal is open: {type: "create" | "edit" | "manage" | "detail" | "profile", id?}
  const [modal, setModal] = useState(null);
  const [notice, setNotice] = useState("");

  useEffect(() => {
    refreshMe()
      .then((d) => setVlogs(d.vlogs))
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, [refreshMe, setVlogs]);

  useEffect(() => {
    if (!notice) return;
    const t = setTimeout(() => setNotice(""), 3500);
    return () => clearTimeout(t);
  }, [notice]);

  const allTags = useMemo(() => [...new Set(vlogs.flatMap((v) => v.tags))].sort(), [vlogs]);
  const shown = selectedTags.length ? vlogs.filter((v) => v.tags.some((t) => selectedTags.includes(t))) : vlogs;
  const current = modal?.id ? vlogs.find((v) => v._id === modal.id) : null;
  const close = () => setModal(null);

  const handleSaved = (saved) => {
    setVlogs((list) => (list.some((v) => v._id === saved._id) ? list.map((v) => (v._id === saved._id ? saved : v)) : [saved, ...list]));
    setNotice(modal?.type === "edit" ? "Vlog actualizat!" : "Vlog postat cu succes!");
  };
  const handleDeleted = (id) => {
    remove(id);
    setNotice("Vlog sters.");
  };

  if (!user) return null;

  return (
    <main className="page profile-page">
      <PageBackdrop />

      <section className="profile" aria-labelledby="profile-name">
        <header className="profile__header">
          <div className="profile__avatar">{user.avatarUrl ? <img src={mediaUrl(user.avatarUrl)} alt="" /> : <CameraIcon />}</div>
          <div className="profile__who">
            <h1 id="profile-name" className="profile__name">
              {user.name}
            </h1>
            <div className="profile__sub">
              <span>Subscribers : 0</span>
              <button type="button" className="btn btn--sm" onClick={() => setModal({ type: "profile" })}>
                Edit Profile
              </button>
            </div>
            <p className="profile__contact">
              {user.email} · {user.phone}
              {user.role === "admin" && <span className="profile__badge">admin</span>}
            </p>
          </div>
        </header>

        <div className="profile__toolbar">
          <button type="button" className="btn profile__create" onClick={() => setModal({ type: "create" })}>
            Create Post
          </button>
          <h2 className="profile__heading">My Vlogs</h2>
          <FilterDropdown tags={allTags} selected={selectedTags} onChange={setSelectedTags} />
        </div>

        {notice && (
          <p className="form-msg form-msg--success profile__notice" role="status">
            {notice}
          </p>
        )}
        {error && (
          <p className="form-msg form-msg--error profile__notice" role="alert">
            {error}
          </p>
        )}

        {loading ? (
          <p className="empty-state">Se incarca vlogurile...</p>
        ) : shown.length ? (
          <div className="profile__grid">
            {shown.map((v) => (
              <VlogCard
                key={v._id}
                vlog={v}
                onOpen={() => setModal({ type: "detail", id: v._id })}
                onChange={patch}
                onMenu={() => setModal({ type: "manage", id: v._id })}
              />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            {vlogs.length ? (
              "Niciun vlog nu are tag-urile selectate."
            ) : (
              <>
                <p>Inca nu ai postat niciun vlog.</p>
                <button type="button" className="btn" style={{ marginTop: 16 }} onClick={() => setModal({ type: "create" })}>
                  Posteaza primul vlog
                </button>
              </>
            )}
          </div>
        )}
      </section>

      {modal?.type === "create" && <CreateVlogModal onClose={close} onSaved={handleSaved} />}
      {modal?.type === "edit" && current && <CreateVlogModal vlog={current} onClose={close} onSaved={handleSaved} />}
      {modal?.type === "manage" && current && (
        <ManageVlogModal vlog={current} onClose={close} onDeleted={handleDeleted} onEdit={(v) => setModal({ type: "edit", id: v._id })} />
      )}
      {modal?.type === "detail" && current && <VlogDetailModal vlog={current} onClose={close} onChange={patch} onDeleted={handleDeleted} />}
      {modal?.type === "profile" && <EditProfileModal onClose={close} />}
    </main>
  );
}
