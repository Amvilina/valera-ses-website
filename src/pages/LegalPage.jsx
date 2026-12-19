import { useNavigate } from "react-router-dom";

export default function LegalPage({ html }) {
  const navigate = useNavigate();

  return (
    <main className="legal" id="content">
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
