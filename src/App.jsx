import { useEffect } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import { LANDINGS } from "./data/landings";
import { CallProvider } from "./components/CallModal";
import CookieBanner from "./components/CookieBanner";
import Footer from "./components/Footer";
import Header from "./components/Header";
import LandingPage from "./pages/LandingPage";
import LegalPage from "./pages/LegalPage";
import ThanksPage from "./pages/ThanksPage";
import privacy from "./legal/privacy.html?raw";
import oferta from "./legal/oferta.html?raw";
import soglasie from "./legal/soglasie.html?raw";
import cookies from "./legal/cookies.html?raw";
import "./../assets/css/main.css";
import "./../assets/css/sections/legal.css";
import "./../assets/css/sections/thanks.css";

const LEGAL = {
  "/privacy.html": {
    title: "Политика конфиденциальности — ГОС СЭС",
    description: "Политика конфиденциальности ИП Гуреева Валерия Вячеславовича, сайт гос-сэс.рф.",
    html: privacy,
  },
  "/oferta.html": {
    title: "Публичная оферта — ГОС СЭС",
    description: "Публичная оферта ИП Гуреева Валерия Вячеславовича на безвозмездный подбор специалистов по дезинсекции, дезинфекции и уничтожению плесени.",
    html: oferta,
  },
  "/soglasie.html": {
    title: "Согласие на обработку персональных данных — ГОС СЭС",
    description: "Согласие пользователя сайта гос-сэс.рф на обработку персональных данных.",
    html: soglasie,
  },
  "/cookies.html": {
    title: "Политика использования файлов cookie — ГОС СЭС",
    description: "Как сайт гос-сэс.рф использует файлы cookie.",
    html: cookies,
  },
};

function usePageChrome() {
  const location = useLocation();
  const landing = Object.values(LANDINGS).find((page) => page.path === location.pathname || (page.path === "/" && location.pathname === "/index.html"));
  const legal = LEGAL[location.pathname];

  useEffect(() => {
    if (landing) {
      document.title = landing.title;
      document.querySelector('meta[name="description"]')?.setAttribute("content", landing.description);
    }
    window.ym?.(114209573, "hit", location.pathname + location.search + location.hash);
    if (location.hash) {
      const id = location.hash.slice(1);
      requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView());
    } else {
      window.scrollTo(0, 0);
    }
  }, [location, landing]);

  return { landing, legal, thanks: location.pathname === "/spasibo.html" };
}

function LandingShell({ page }) {
  useEffect(() => {
    if (!document.querySelector('link[href*="cdn.envybox.io"]')) {
      const link = document.createElement("link");
      link.rel = "stylesheet";
      link.href = "https://cdn.envybox.io/widget/cbk.css";
      document.head.append(link);
    }
    if (!document.querySelector('script[src*="cdn.envybox.io"]')) {
      const script = document.createElement("script");
      script.src = "https://cdn.envybox.io/widget/cbk.js?wcb_code=e65398c9c5c36e1660ae6822b784f4d7";
      script.async = true;
      script.charset = "UTF-8";
      document.body.append(script);
    }
  }, []);

  return (
    <CallProvider>
      <Header variant="landing" />
      <LandingPage page={page} />
      <Footer />
      <CookieBanner />
    </CallProvider>
  );
}

export default function App() {
  usePageChrome();

  return (
    <Routes>
      <Route path="/" element={<LandingShell page={LANDINGS.home} />} />
      <Route path="/index.html" element={<LandingShell page={LANDINGS.home} />} />
      <Route path="/tarakany.html" element={<LandingShell page={LANDINGS.tarakany} />} />
      <Route path="/klopy.html" element={<LandingShell page={LANDINGS.klopy} />} />
      <Route path="/gryzuny.html" element={<LandingShell page={LANDINGS.gryzuny} />} />
      <Route path="/dezinfekciya.html" element={<LandingShell page={LANDINGS.dezinfekciya} />} />
      {Object.entries(LEGAL).map(([path, page]) => (
        <Route
          key={path}
          path={path}
          element={
            <>
              <Header variant="legal" />
              <LegalPage {...page} />
              <Footer compact />
            </>
          }
        />
      ))}
      <Route
        path="/spasibo.html"
        element={
          <>
            <Header variant="thanks" />
            <ThanksPage />
            <Footer compact />
          </>
        }
      />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
