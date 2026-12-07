import { mediaUrl } from "../api.js";
import { plural } from "../format.js";
import LikeButton from "./LikeButton.jsx";
import { DotsIcon, PlayIcon } from "./Icons.jsx";
import "./VlogCard.css";

/**
 * Thumbnail (first frame of the video) + title + views + likes + tags.
 * `onMenu` adds the ⋮ button used on the profile page.
 */
export default function VlogCard({ vlog, onOpen, onChange, onMenu, rank }) {
  return (
    <article className="vcard">
      <button type="button" className="vcard__thumb" onClick={() => onOpen(vlog)} aria-label={`Deschide ${vlog.title}`}>
        {/* #t=0.5 makes browsers render a frame instead of a black box */}
        <video src={`${mediaUrl(vlog.videoUrl)}#t=0.5`} preload="metadata" muted playsInline tabIndex={-1} />
        <span className="vcard__play">
          <PlayIcon />
        </span>
        {rank && <span className="vcard__rank">#{rank}</span>}
      </button>

      <div className="vcard__body">
        <div className="vcard__row">
          <h3 className="vcard__title" title={vlog.title}>
            {vlog.title}
          </h3>
          {onMenu ? (
            <button type="button" className="vcard__menu" onClick={() => onMenu(vlog)} aria-label={`Optiuni pentru ${vlog.title}`}>
              <DotsIcon />
            </button>
          ) : (
            <LikeButton vlog={vlog} onChange={(c) => onChange(vlog._id, c)} />
          )}
        </div>
        <div className="vcard__meta">
          <span>{plural(vlog.views, "view", "views")}</span>
          {onMenu && <span>· {plural(vlog.likes, "like", "likes")}</span>}
          {!onMenu && vlog.author?.name && <span className="vcard__author">· {vlog.author.name}</span>}
        </div>
        {vlog.tags.length > 0 && (
          <ul className="vcard__tags" aria-label="Tags">
            {vlog.tags.slice(0, 4).map((t) => (
              <li key={t} className="chip">
                {t}
              </li>
            ))}
          </ul>
        )}
      </div>
    </article>
  );
}
