import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      setVisible(localStorage.getItem("cookie-ok") !== "1");
    } catch {
      setVisible(true);
    }
  }, []);

  if (!visible) return null;

  return (
    <div className="cookie" id="cookie">
      <p>
        Оставаясь на сайте, вы соглашаетесь<br />
        с тем, что мы используем <Link to="/cookies.html">файлы cookie</Link>.
      </p>
      <button
        className="cookie-x"
        type="button"
        aria-label="Закрыть"
        onClick={() => {
          try {
            localStorage.setItem("cookie-ok", "1");
          } catch {
            /* stay closed for this view */
          }
          setVisible(false);
        }}
      ></button>
    </div>
  );
}
