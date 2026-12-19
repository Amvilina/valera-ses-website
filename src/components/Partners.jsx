import { useEffect, useRef } from "react";
import { PARTNERS } from "../data/site";

export default function Partners() {
  const scroller = useRef(null);
  const track = useRef(null);
  const prev = useRef(null);
  const next = useRef(null);

  useEffect(() => {
    const scrollerNode = scroller.current;
    const trackNode = track.current;
    if (!scrollerNode || !trackNode) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");

    const stepSize = () => {
      const first = trackNode.children[0];
      const second = trackNode.children[1];
      if (!first) return 0;
      if (!second) return first.getBoundingClientRect().width;
      return second.offsetLeft - first.offsetLeft;
    };

    const updateButtons = () => {
      const max = scrollerNode.scrollWidth - scrollerNode.clientWidth;
      const left = scrollerNode.scrollLeft;
      if (prev.current) prev.current.disabled = left <= 1;
      if (next.current) next.current.disabled = left >= max - 1;
    };

    const move = (dir) => {
      const distance = dir * stepSize();
      if (reduce.matches) {
        scrollerNode.scrollLeft += distance;
        updateButtons();
        return;
      }
      scrollerNode.scrollBy({ left: distance, behavior: "smooth" });
    };

    const onPrev = () => move(-1);
    const onNext = () => move(1);
    const onWheel = (event) => {
      if (event.deltaX !== 0) event.preventDefault();
    };

    prev.current?.addEventListener("click", onPrev);
    next.current?.addEventListener("click", onNext);
    scrollerNode.addEventListener("wheel", onWheel, { passive: false });
    scrollerNode.addEventListener("scroll", updateButtons);
    window.addEventListener("resize", updateButtons);
    updateButtons();

    return () => {
      prev.current?.removeEventListener("click", onPrev);
      next.current?.removeEventListener("click", onNext);
      scrollerNode.removeEventListener("wheel", onWheel);
      scrollerNode.removeEventListener("scroll", updateButtons);
      window.removeEventListener("resize", updateButtons);
    };
  }, []);

  return (
    <div className="partners-bar">
      <button className="partners-arrow" type="button" ref={prev} aria-label="Влево">
        <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M11.25 3.25 4.75 8l6.5 4.75" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
      </button>
      <div className="partners-scroller" ref={scroller}>
        <ul className="partners-track" role="list" ref={track}>
          {PARTNERS.map((item) => (
            <li className="partners-logo" key={item.src}>
              <img src={item.src} alt={item.alt} width={item.w} height={item.h} loading="lazy" />
            </li>
          ))}
        </ul>
      </div>
      <button className="partners-arrow" type="button" ref={next} aria-label="Вправо">
        <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4.75 3.25 11.25 8l-6.5 4.75" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
      </button>
    </div>
  );
}
