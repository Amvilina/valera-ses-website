import { Link } from "react-router-dom";
import { SERVICES } from "../data/site";

export default function NotFoundPage() {
  return (
    <main className="notfound" id="content">
      <div className="wrap">
        <h1>Страница не найдена</h1>
        <p>Такого адреса на сайте нет.</p>
        <p className="notfound-home">
          <Link to="/">На главную</Link>
        </p>
        <ul className="notfound-links">
          {SERVICES.map((item) => (
            <li key={item.href}>
              <Link to={item.href}>{item.label}</Link>
            </li>
          ))}
          <li>
            <Link to="/blog.html">Блог</Link>
          </li>
        </ul>
      </div>
    </main>
  );
}
