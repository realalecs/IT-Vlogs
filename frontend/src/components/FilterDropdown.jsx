import { useEffect, useId, useRef, useState } from "react";
import { api } from "../api.js";
import { FilterIcon, SearchIcon } from "./Icons.jsx";
import "./FilterDropdown.css";

/**
 * "Filters" button + "FILTER BY TAGS" panel with a search bar and checkboxes.
 * - remote: tags come from GET /api/tags?search= (debounced)
 * - otherwise: pass the available `tags` array (filtered locally)
 * Selected tags combine with OR logic (handled by the caller / backend).
 */
export default function FilterDropdown({ selected, onChange, tags: localTags, remote = false, align = "right" }) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [remoteTags, setRemoteTags] = useState([]);
  const [loading, setLoading] = useState(false);
  const rootRef = useRef(null);
  const panelId = useId();

  // close on outside click / Escape
  useEffect(() => {
    if (!open) return;
    const onDown = (e) => !rootRef.current?.contains(e.target) && setOpen(false);
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  // debounced tag search
  useEffect(() => {
    if (!remote || !open) return;
    const ctrl = new AbortController();
    const t = setTimeout(() => {
      setLoading(true);
      api(`/api/tags?search=${encodeURIComponent(query.trim())}`, { signal: ctrl.signal })
        .then((d) => setRemoteTags(d.tags))
        .catch(() => {})
        .finally(() => setLoading(false));
    }, 250);
    return () => {
      clearTimeout(t);
      ctrl.abort();
    };
  }, [remote, open, query]);

  const q = query.trim().toLowerCase();
  const available = remote ? remoteTags : (localTags || []).filter((t) => t.includes(q));
  // keep selected tags visible even if the search hides them
  const shown = [...new Set([...selected.filter((t) => t.includes(q)), ...available])];

  const toggle = (tag) => onChange(selected.includes(tag) ? selected.filter((t) => t !== tag) : [...selected, tag]);

  return (
    <div className="filter" ref={rootRef}>
      <button
        type="button"
        className="btn btn--sm filter__btn"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((o) => !o)}
      >
        <FilterIcon />
        Filters
        {selected.length > 0 && <span className="filter__count">{selected.length}</span>}
      </button>

      {open && (
        <div id={panelId} className={`filter__panel filter__panel--${align}`} role="group" aria-label="Filtreaza dupa tag-uri">
          <p className="filter__heading">FILTER BY TAGS</p>
          <label className="filter__search">
            <span className="sr-only">Cauta tag</span>
            <input type="search" value={query} placeholder="Search..." onChange={(e) => setQuery(e.target.value)} autoFocus />
            <SearchIcon />
          </label>

          <ul className="filter__list">
            {shown.map((tag) => (
              <li key={tag}>
                <label className="filter__item">
                  <span>{tag.toUpperCase()}</span>
                  <input type="checkbox" checked={selected.includes(tag)} onChange={() => toggle(tag)} />
                </label>
              </li>
            ))}
            {!shown.length && <li className="filter__empty">{loading ? "Se incarca..." : "Niciun tag gasit"}</li>}
          </ul>

          {selected.length > 0 && (
            <button type="button" className="filter__clear" onClick={() => onChange([])}>
              Clear filters
            </button>
          )}
        </div>
      )}
    </div>
  );
}
