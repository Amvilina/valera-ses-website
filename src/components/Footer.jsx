import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { SERVICES } from "../data/site";
import { PhoneLink } from "./PhoneLink";
import { lockScroll, restoreScroll } from "../lib/scrollLock";

export default function Footer({ compact = false }) {
  const license = useRef(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const node = license.current;
    if (!node || compact) return;
    const onClose = () => {
      setOpen(false);
      restoreScroll();
      requestAnimationFrame(() => restoreScroll());
    };
    node.addEventListener("close", onClose);
    return () => node.removeEventListener("close", onClose);
  }, [compact]);

  useEffect(() => {
    const node = license.current;
    if (!node) return;
    if (open && !node.open) {
      lockScroll();
      node.showModal();
    }
  }, [open]);

  return (
    <>
      <footer className="site-footer">
        <div className="wrap">
          <Link className="site-logo" to="/">
            <img src="/assets/img/logo.webp" alt="ГОС СЭС" width="116" height="128" />
            <span>ГОС СЭС</span>
          </Link>
          {compact ? null : (
            <>
              <p>
                <a
                  className="is-doc"
                  href="/assets/img/license-erul.webp"
                  onClick={(event) => {
                    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
                    event.preventDefault();
                    setOpen(true);
                  }}
                >
                  Лицензия ЕРУЛ<br />№ 50.99.08.003.Л.000028.04.26
                </a>
              </p>
              <p>
                <Link className="is-doc" to="/privacy.html">Политика конфиденциальности</Link>
                <br />
                <Link className="is-doc" to="/oferta.html">Публичная оферта</Link>
              </p>
              <p>
                {SERVICES.slice(0, 3).map((item, index) => (
                  <span key={item.href}>
                    {index ? " · " : null}
                    <Link to={item.href}>{item.label}</Link>
                  </span>
                ))}
                <br />
                <Link to={SERVICES[3].href}>{SERVICES[3].label}</Link>
                {" · "}
                <Link to="/blog.html">Блог</Link>
              </p>
            </>
          )}
          <p><PhoneLink /></p>
        </div>
      </footer>
      {compact ? null : (
        <dialog
          className="cert-lightbox"
          id="license-view"
          aria-label="Просмотр лицензии"
          ref={license}
          onClick={(event) => {
            if (event.target === license.current) license.current.close();
          }}
        >
          <button className="cert-lightbox-close" type="button" aria-label="Закрыть" onClick={() => license.current?.close()}></button>
          <div className="cert-lightbox-stage">
            <img src="/assets/img/license-erul.webp" alt="Лицензия ЕРУЛ № 50.99.08.003.Л.000028.04.26" width="1309" height="1853" />
          </div>
        </dialog>
      )}
    </>
  );
}
