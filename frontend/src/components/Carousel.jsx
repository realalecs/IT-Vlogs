import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "./Icons.jsx";
import "./Carousel.css";

/** Horizontal scroll-snap track with ‹ › buttons (Figma "MOST LIKED" / "VLOGURI IT"). */
export default function Carousel({ children, label }) {
  const track = useRef(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(false);

  const update = useCallback(() => {
    const el = track.current;
    if (!el) return;
    setCanPrev(el.scrollLeft > 4);
    setCanNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  }, []);

  useEffect(() => {
    const el = track.current;
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, [update, children]);

  const scrollBy = (dir) => {
    const el = track.current;
    const item = el.firstElementChild;
    const step = item ? item.getBoundingClientRect().width + 24 : el.clientWidth;
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  return (
    <div className="carousel" role="region" aria-roledescription="carousel" aria-label={label}>
      <button type="button" className="carousel__arrow carousel__arrow--prev" onClick={() => scrollBy(-1)} disabled={!canPrev} aria-label="Anterior">
        <ChevronLeft />
      </button>
      <div className="carousel__track" ref={track} onScroll={update}>
        {children}
      </div>
      <button type="button" className="carousel__arrow carousel__arrow--next" onClick={() => scrollBy(1)} disabled={!canNext} aria-label="Urmator">
        <ChevronRight />
      </button>
    </div>
  );
}
