import { useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import { MAX_URL, SERVICES, TG_URL } from "../data/site";
import { CallButton } from "./CallModal";
import { PhoneLink } from "./PhoneLink";

function Socials() {
  return (
    <div className="header-social">
      <a href={MAX_URL} target="_blank" rel="noopener noreferrer">
        <img src="/assets/img/social-max.svg" alt="Макс" width="24" height="24" />
      </a>
      <a href={TG_URL} target="_blank" rel="noopener noreferrer">
        <img src="/assets/img/social-tg.svg" alt="Telegram" width="24" height="24" />
      </a>
    </div>
  );
}

function Stats() {
  return (
    <div className="header-meta is-stats">
      <p className="header-city">11 лет опыта</p>
      <p className="header-hours">Более 2400 довольных клиентов</p>
    </div>
  );
}

const SECTION_PAGES = new Set([
  "/",
  "/tarakany.html",
  "/klopy.html",
  "/gryzuny.html",
  "/myshi.html",
  "/krysy.html",
  "/blohi.html",
  "/kozheedy.html",
  "/dezinfekciya.html",
]);

export default function Header({ variant = "landing" }) {
  const header = useRef(null);
  const navOn = useRef(null);
  const { pathname } = useLocation();
  const sectionHref = (id) => (SECTION_PAGES.has(pathname) ? `#${id}` : `/#${id}`);

  useEffect(() => {
    const node = header.current;
    if (!node) return;
    const setOffset = () => {
      document.documentElement.style.setProperty("--header-offset", `${node.getBoundingClientRect().height}px`);
    };
    setOffset();
    const observer = "ResizeObserver" in window ? new ResizeObserver(setOffset) : null;
    observer?.observe(node);
    return () => observer?.disconnect();
  }, []);

  useEffect(() => {
    if (variant !== "landing") return;
    const close = () => {
      if (navOn.current) navOn.current.checked = false;
    };
    const onKey = (event) => {
      if (event.key === "Escape") close();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [variant]);

  const closeNav = (event) => {
    if (event.target.closest("a") && navOn.current) navOn.current.checked = false;
  };

  return (
    <header className="site-header" ref={header}>
      <div className="wrap">
        <Link className="site-logo" to="/">
          <img src="/assets/img/logo.webp" alt="ГОС СЭС" width="116" height="128" />
          <span>ГОС СЭС</span>
        </Link>
        {variant === "legal" || variant === "thanks" ? (
          <Link className="legal-back" to="/">На главную</Link>
        ) : null}
        {variant === "landing" ? (
          <>
            <input className="nav-check visually-hidden" id="nav-on" type="checkbox" ref={navOn} />
            <div className="header-end">
              <Stats />
              <div className="header-mid">
                <PhoneLink className="header-phone" />
                <Socials />
              </div>
              <CallButton>
                Вызвать специалиста<span className="btn-off" aria-hidden="true">−10%</span>
              </CallButton>
            </div>
            <label className="nav-burger" htmlFor="nav-on">
              <span className="visually-hidden">Меню</span>
              <span className="nav-burger-icon" aria-hidden="true"></span>
            </label>
            <div className="nav-modal" onClick={closeNav}>
              <label className="nav-modal-dismiss" htmlFor="nav-on">
                <span className="visually-hidden">Закрыть меню</span>
              </label>
              <div className="nav-modal-card">
                <nav className="site-nav" aria-label="Разделы">
                  <details className="nav-drop">
                    <summary>Вредители</summary>
                    <div className="nav-drop-list">
                      {SERVICES.map((item) => (
                        <Link key={item.href} to={item.href}>{item.label}</Link>
                      ))}
                    </div>
                  </details>
                  <a href={sectionHref("services")}>Цены</a>
                  <a href={sectionHref("process")}>Как работаем</a>
                  <a href={sectionHref("why")}>Преимущества</a>
                  <a href={sectionHref("team")}>Команда</a>
                  <a href={sectionHref("faq")}>FAQ</a>
                  <a href={sectionHref("contacts")}>Контакты</a>
                  <Link className="nav-page" to="/blog.html">Блог</Link>
                </nav>
                <div className="nav-modal-end">
                  <Stats />
                  <Socials />
                  <PhoneLink className="header-phone" />
                  <CallButton>
                    Вызвать специалиста<span className="btn-off" aria-hidden="true">−10%</span>
                  </CallButton>
                </div>
              </div>
            </div>
          </>
        ) : null}
      </div>
    </header>
  );
}
