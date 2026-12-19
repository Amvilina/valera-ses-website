import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function LegalPage({ html, title, description }) {
  const navigate = useNavigate();

  useEffect(() => {
    document.title = title;
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute("content", description);
  }, [title, description]);

  return (
    <main className="legal">
      <article
        className="wrap legal-doc"
        dangerouslySetInnerHTML={{ __html: html }}
        onClick={(event) => {
          const link = event.target.closest("a");
          if (!link) return;
          const href = link.getAttribute("href") || "";
          if (!href.startsWith("/") || href.startsWith("//")) return;
          if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
          event.preventDefault();
          navigate(href);
        }}
      />
    </main>
  );
}
