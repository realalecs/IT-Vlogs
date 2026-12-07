import { useCallback, useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { api } from "../api.js";
import { useAuth } from "../context/authContext.js";
import useVlogList from "../hooks/useVlogList.js";
import { PageBackdrop } from "../components/Illustrations.jsx";
import Carousel from "../components/Carousel.jsx";
import VlogCard from "../components/VlogCard.jsx";
import FilterDropdown from "../components/FilterDropdown.jsx";
import VlogDetailModal from "../components/VlogDetailModal.jsx";
import { SearchIcon } from "../components/Icons.jsx";
import "./Search.css";

const TOP_LIMIT = 3;

/** Figma "pagina de vloguri": search bar, MOST LIKED leaderboard, VLOGURI IT list with tag filters. */
export default function Search() {
  const { token } = useAuth();
  const [params, setParams] = useSearchParams();
  const q = params.get("q") || "";
  const tagsParam = params.get("tags") || "";
  const selectedTags = tagsParam ? tagsParam.split(",") : [];

  const [query, setQuery] = useState(q);
  const top = useVlogList();
  const all = useVlogList();
  const { patch: patchTop, remove: removeTop, setVlogs: setTop } = top;
  const { patch: patchAll, remove: removeAll, setVlogs: setAll } = all;
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [openId, setOpenId] = useState(null);

  const updateParams = useCallback(
    (next) => {
      const p = new URLSearchParams(params);
      Object.entries(next).forEach(([k, v]) => (v ? p.set(k, v) : p.delete(k)));
      setParams(p, { replace: true });
    },
    [params, setParams],
  );

  // debounce typing into ?q=
  useEffect(() => {
    if (query === q) return;
    const t = setTimeout(() => updateParams({ q: query.trim() }), 300);
    return () => clearTimeout(t);
  }, [query, q, updateParams]);

  // leaderboard (reload when login state changes so likedByMe is right)
  useEffect(() => {
    api(`/api/vlogs/top?limit=${TOP_LIMIT}`)
      .then((d) => setTop(d.vlogs))
      .catch(() => {});
  }, [token, setTop]);

  useEffect(() => {
    const ctrl = new AbortController();
    const qs = new URLSearchParams();
    if (q) qs.set("search", q);
    if (tagsParam) qs.set("tags", tagsParam);
    setLoading(true);
    setError("");
    api(`/api/vlogs?${qs}`, { signal: ctrl.signal })
      .then((d) => setAll(d.vlogs))
      .catch((e) => e.name !== "AbortError" && setError(e.message))
      .finally(() => !ctrl.signal.aborted && setLoading(false));
    return () => ctrl.abort();
  }, [q, tagsParam, token, setAll]);

  // a like/view in one list must show up in the other one too
  const patchBoth = useCallback(
    (id, changes) => {
      patchTop(id, changes);
      patchAll(id, changes);
    },
    [patchTop, patchAll],
  );
  const removeBoth = (id) => {
    removeTop(id);
    removeAll(id);
  };

  const openVlog = openId && (all.vlogs.find((v) => v._id === openId) || top.vlogs.find((v) => v._id === openId));
  const filtering = Boolean(q || tagsParam);

  return (
    <main className="page search-page">
      <PageBackdrop />

      <form className="search-bar" role="search" onSubmit={(e) => (e.preventDefault(), updateParams({ q: query.trim() }))}>
        <label htmlFor="search-input" className="sr-only">
          Cauta vloguri
        </label>
        <input id="search-input" type="search" placeholder="Search" value={query} onChange={(e) => setQuery(e.target.value)} />
        <button type="submit" aria-label="Cauta">
          <SearchIcon />
        </button>
      </form>

      {!filtering && top.vlogs.length > 0 && (
        <section className="vsection vsection--top" aria-labelledby="top-title">
          <h1 id="top-title" className="vsection__title">
            MOST LIKED
          </h1>
          <Carousel label="Cele mai apreciate vloguri">
            {top.vlogs.map((v, i) => (
              <VlogCard key={v._id} vlog={v} rank={i + 1} onOpen={() => setOpenId(v._id)} onChange={patchBoth} />
            ))}
          </Carousel>
        </section>
      )}

      <section className="vsection" aria-labelledby="all-title">
        <div className="vsection__bar">
          <span />
          <h2 id="all-title" className="vsection__title">
            VLOGURI IT
          </h2>
          <FilterDropdown remote selected={selectedTags} onChange={(tags) => updateParams({ tags: tags.join(",") })} />
        </div>

        {filtering && (
          <p className="vsection__summary">
            {loading ? "Se cauta..." : `${all.vlogs.length} rezultate`}
            {q && <> pentru „{q}”</>}
            {selectedTags.length > 0 && <> · tag-uri: {selectedTags.join(" / ")}</>}
            <button type="button" className="vsection__reset" onClick={() => (setQuery(""), setParams({}, { replace: true }))}>
              Reseteaza
            </button>
          </p>
        )}

        {error ? (
          <p className="form-msg form-msg--error">{error}</p>
        ) : loading && !all.vlogs.length ? (
          <p className="empty-state">Se incarca...</p>
        ) : all.vlogs.length ? (
          <div className="vsection__grid">
            {all.vlogs.map((v) => (
              <VlogCard key={v._id} vlog={v} onOpen={() => setOpenId(v._id)} onChange={patchBoth} />
            ))}
          </div>
        ) : (
          <p className="empty-state">{filtering ? "Niciun vlog nu se potriveste." : "Inca nu exista vloguri. Fii primul care posteaza!"}</p>
        )}
      </section>

      {openVlog && <VlogDetailModal vlog={openVlog} onClose={() => setOpenId(null)} onChange={patchBoth} onDeleted={removeBoth} />}
    </main>
  );
}
