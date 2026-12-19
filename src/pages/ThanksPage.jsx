import { useEffect } from "react";

export default function ThanksPage() {
  useEffect(() => {
    document.title = "Спасибо за заявку — ГОС СЭС";
    let robots = document.querySelector('meta[name="robots"]');
    if (!robots) {
      robots = document.createElement("meta");
      robots.setAttribute("name", "robots");
      document.head.append(robots);
    }
    robots.setAttribute("content", "noindex");
    return () => robots?.remove();
  }, []);

  return (
    <main className="thanks">
      <div className="wrap">
        <h1>Спасибо за заявку</h1>
        <p>Свяжемся с вами в течение часа</p>
      </div>
    </main>
  );
}
