import { useEffect } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import { LANDINGS } from "./data/landings";
import { CallProvider } from "./components/CallModal";
import CookieBanner from "./components/CookieBanner";
import Footer from "./components/Footer";
import Header from "./components/Header";
import Seo from "./components/Seo";
import LandingPage from "./pages/LandingPage";
import LegalPage from "./pages/LegalPage";
import ThanksPage from "./pages/ThanksPage";
import BlogPage from "./pages/BlogPage";
import BlogPostPage from "./pages/BlogPostPage";
import NotFoundPage from "./pages/NotFoundPage";
import { CityProvider, useCity } from "./lib/CityContext";
import { POSTS, getPost } from "./data/blog";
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

  useEffect(() => {
    window.ym?.(
      114209573,
      "hit",
      `https://гос-сэс.рф${location.pathname}${location.search}${location.hash}`,
    );
    if (location.hash) {
      const id = location.hash.slice(1);
      requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView());
    } else {
      window.scrollTo(0, 0);
    }
  }, [location]);
}

function LandingShell({ page }) {
  const { personalize } = useCity();
  const view = personalize(page);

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
      <LandingPage page={view} />
      <Footer />
      <CookieBanner />
    </CallProvider>
  );
}

export default function App() {
  const location = useLocation();
  usePageChrome();

  return (
    <CityProvider>
      <Seo pathname={location.pathname} search={location.search} />
      <a className="skip-link" href="#content">К содержанию</a>
      <Routes>
        <Route path="/" element={<LandingShell page={LANDINGS.home} />} />
        <Route path="/index.html" element={<Navigate to="/" replace />} />
        <Route path="/tarakany.html" element={<LandingShell page={LANDINGS.tarakany} />} />
        <Route path="/klopy.html" element={<LandingShell page={LANDINGS.klopy} />} />
        <Route path="/gryzuny.html" element={<LandingShell page={LANDINGS.gryzuny} />} />
        <Route path="/myshi.html" element={<LandingShell page={LANDINGS.myshi} />} />
        <Route path="/krysy.html" element={<LandingShell page={LANDINGS.krysy} />} />
        <Route path="/blohi.html" element={<LandingShell page={LANDINGS.blohi} />} />
        <Route path="/kozheedy.html" element={<LandingShell page={LANDINGS.kozheedy} />} />
        <Route path="/dezinfekciya.html" element={<LandingShell page={LANDINGS.dezinfekciya} />} />
        <Route
          path="/blog.html"
          element={
            <CallProvider>
              <Header variant="landing" />
              <BlogPage />
              <Footer />
              <CookieBanner />
            </CallProvider>
          }
        />
        {POSTS.map((post) => (
          <Route
            key={post.path}
            path={post.path}
            element={
              <CallProvider>
                <Header variant="landing" />
                <BlogPostPage post={getPost(post.path)} />
                <Footer />
                <CookieBanner />
              </CallProvider>
            }
          />
        ))}
        {Object.entries(LEGAL).map(([path, page]) => (
          <Route
            key={path}
            path={path}
            element={
              <>
                <Header variant="legal" />
                <LegalPage html={page.html} />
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
        <Route
          path="/404.html"
          element={
            <>
              <Header variant="thanks" />
              <NotFoundPage />
              <Footer compact />
            </>
          }
        />
        <Route
          path="*"
          element={
            <>
              <Header variant="thanks" />
              <NotFoundPage />
              <Footer compact />
            </>
          }
        />
      </Routes>
    </CityProvider>
  );
}
