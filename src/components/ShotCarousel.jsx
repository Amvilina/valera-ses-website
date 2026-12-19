import { useEffect, useRef, useState } from "react";
import { lockScroll, restoreScroll } from "../lib/scrollLock";

export default function ShotCarousel({ items, lightboxId, label, className = "" }) {
  const track = useRef(null);
  const dialog = useRef(null);
  const swipeX = useRef(0);
  const [index, setIndex] = useState(0);
  const [open, setOpen] = useState(false);

  const reduced = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const step = () => {
    const node = track.current;
    const item = node?.querySelector(".certs-item");
    if (!node || !item) return 0;
    const styles = getComputedStyle(node);
    const gap = Number.parseFloat(styles.columnGap || styles.gap) || 16;
    return item.getBoundingClientRect().width + gap;
  };

  const show = (next) => {
    const i = (next + items.length) % items.length;
    setIndex(i);
    const neighbor = items[(i + 1) % items.length];
    const preload = new Image();
    preload.src = neighbor.src;
  };

  useEffect(() => {
    const node = dialog.current;
    if (!node) return;
    const onClose = () => {
      setOpen(false);
      restoreScroll();
      requestAnimationFrame(() => restoreScroll());
    };
    node.addEventListener("close", onClose);
    return () => node.removeEventListener("close", onClose);
  }, []);

  useEffect(() => {
    const node = dialog.current;
    if (!node) return;
    if (open && !node.open) {
      lockScroll();
      node.showModal();
    }
  }, [open]);

  const current = items[index];

  return (
    <>
      <div className={`certs-carousel ${className}`.trim()}>
        <button
          className="certs-arrow is-prev"
          type="button"
          aria-label="Назад"
          onClick={() => track.current?.scrollBy({ left: -step(), behavior: reduced ? "auto" : "smooth" })}
        >
          ‹
        </button>
        <div className="certs-track" ref={track}>
          {items.map((item, i) => (
            <button
              key={item.src}
              className="certs-item"
              type="button"
              onClick={() => {
                show(i);
                setOpen(true);
              }}
            >
              <img src={item.thumb || item.src} alt={item.alt} width={item.tw || item.w} height={item.th || item.h} loading="lazy" />
            </button>
          ))}
        </div>
        <button
          className="certs-arrow is-next"
          type="button"
          aria-label="Вперёд"
          onClick={() => track.current?.scrollBy({ left: step(), behavior: reduced ? "auto" : "smooth" })}
        >
          ›
        </button>
      </div>
      <dialog
        className="cert-lightbox"
        id={lightboxId}
        aria-label={label}
        ref={dialog}
        onClick={(event) => {
          if (event.target === dialog.current) dialog.current.close();
        }}
        onKeyDown={(event) => {
          if (event.key === "ArrowRight") {
            event.preventDefault();
            show(index + 1);
          }
          if (event.key === "ArrowLeft") {
            event.preventDefault();
            show(index - 1);
          }
        }}
      >
        <button className="cert-lightbox-close" type="button" aria-label="Закрыть" onClick={() => dialog.current?.close()}></button>
        <div className="cert-lightbox-stage">
          <button className="certs-arrow is-prev" type="button" aria-label="Предыдущий" onClick={() => show(index - 1)}>‹</button>
          <img
            alt={current?.alt || ""}
            src={current?.src}
            onPointerDown={(event) => {
              swipeX.current = event.clientX;
            }}
            onPointerUp={(event) => {
              const delta = event.clientX - swipeX.current;
              if (delta > 48) show(index - 1);
              if (delta < -48) show(index + 1);
            }}
          />
          <button className="certs-arrow is-next" type="button" aria-label="Следующий" onClick={() => show(index + 1)}>›</button>
        </div>
      </dialog>
    </>
  );
}
