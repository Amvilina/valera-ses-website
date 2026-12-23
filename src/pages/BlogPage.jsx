import { Link } from "react-router-dom";
import { BLOG_INDEX, POSTS } from "../data/blog";

export default function BlogPage() {
  return (
    <main id="content">
      <nav className="crumbs wrap" aria-label="Навигация">
        <ol>
          <li><Link to="/">Главная</Link></li>
          <li aria-current="page">{BLOG_INDEX.crumb}</li>
        </ol>
      </nav>
      <section className="blog-index">
        <div className="wrap">
          <div className="section-head">
            <h1>Блог</h1>
          </div>
          <ul className="blog-gallery" role="list">
            {[...POSTS].sort((a, b) => b.date.localeCompare(a.date)).map((post) => (
              <li key={post.path}>
                <article className="blog-card">
                  <Link className="blog-card-shot" to={post.path}>
                    <img
                      src={post.image}
                      srcSet={post.imageSrcSet}
                      sizes="(min-width: 64rem) 22rem, (min-width: 40rem) 44vw, 92vw"
                      alt={post.imageAlt}
                      width={post.imageW}
                      height={post.imageH}
                    />
                  </Link>
                  <p className="blog-meta">
                    <time dateTime={post.date}>{post.dateLabel}</time>
                    <span>{post.read}</span>
                  </p>
                  <h2>
                    <Link to={post.path}>{post.h1}</Link>
                  </h2>
                  <p>{post.excerpt}</p>
                </article>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}
