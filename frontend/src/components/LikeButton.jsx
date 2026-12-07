import { useRef } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { api } from "../api.js";
import { useAuth } from "../context/authContext.js";
import { formatCount } from "../format.js";
import { LikeIcon } from "./Icons.jsx";
import "./LikeButton.css";

/**
 * Optimistic like toggle. `onChange({likedByMe, likes})` is called right away and again with
 * the server's numbers (or with the old values if the request fails).
 */
export default function LikeButton({ vlog, onChange, size = "md" }) {
  const { isLoggedIn } = useAuth();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const busy = useRef(false);

  async function toggle(e) {
    e.stopPropagation();
    if (!isLoggedIn) {
      navigate("/login", { state: { from: pathname } });
      return;
    }
    if (busy.current) return;
    busy.current = true;
    const before = { likedByMe: vlog.likedByMe, likes: vlog.likes };
    onChange({ likedByMe: !before.likedByMe, likes: before.likes + (before.likedByMe ? -1 : 1) });
    try {
      const res = await api(`/api/vlogs/${vlog._id}/like`, { method: "POST" });
      onChange({ likedByMe: res.liked, likes: res.likes });
    } catch {
      onChange(before);
    } finally {
      busy.current = false;
    }
  }

  return (
    <button
      type="button"
      className={`like like--${size}` + (vlog.likedByMe ? " is-liked" : "")}
      onClick={toggle}
      aria-pressed={vlog.likedByMe}
      aria-label={vlog.likedByMe ? "Unlike" : "Like"}
      title={isLoggedIn ? (vlog.likedByMe ? "Unlike" : "Like") : "Logheaza-te ca sa dai like"}
    >
      <LikeIcon filled={vlog.likedByMe} className="like__icon" />
      <span className="like__count">{formatCount(vlog.likes)}</span>
    </button>
  );
}
