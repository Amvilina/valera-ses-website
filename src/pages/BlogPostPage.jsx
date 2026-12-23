import { Link } from "react-router-dom";
import LeadForm from "../components/LeadForm";
import RichText from "../components/RichText";

function Block({ block }) {
  if (block.type === "p") return <p><RichText text={block.text} /></p>;
  if (block.type === "checks") {
    return (
      <ul className="checks">
        {block.items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    );
  }
  if (block.type === "steps") {
    return (
      <ol className="blog-steps">
        {block.items.map(([title, text], index) => (
          <li key={title}>
            <span className="blog-step-num" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
            <div>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          </li>
        ))}
      </ol>
    );
  }
  if (block.type === "links") {
    return (
      <ul className="blog-links">
        {block.items.map(([href, label]) => (
          <li key={href}><Link to={href}>{label}</Link></li>
        ))}
      </ul>
    );
  }
  return null;
}

export default function BlogPostPage({ post }) {
  return (
    <main id="content">
      <nav className="crumbs wrap" aria-label="Навигация">
        <ol>
          <li><Link to="/">Главная</Link></li>
          <li><Link to="/blog.html">Блог</Link></li>
          <li aria-current="page">{post.crumb}</li>
        </ol>
      </nav>
      <article className="blog-post">
        <div className="wrap blog-article">
          <header className="blog-post-head">
            <p className="section-kicker">{post.kicker}</p>
            <h1>{post.h1}</h1>
            <p className="blog-meta">
              <time dateTime={post.date}>{post.dateLabel}</time>
              <span>{post.read}</span>
            </p>
            <p className="blog-lead">{post.lead}</p>
          </header>
          <figure className="blog-post-shot">
            <img
              src={post.image}
              srcSet={post.imageSrcSet}
              sizes="(min-width: 42rem) 42rem, 92vw"
              alt={post.imageAlt}
              width={post.imageW}
              height={post.imageH}
              fetchPriority="high"
            />
          </figure>
          <div className="blog-post-body">
            {post.sections.map((section) => (
              <section key={section.title}>
                <h2>{section.title}</h2>
                {section.blocks.map((block, index) => (
                  <Block block={block} key={`${section.title}-${index}`} />
                ))}
              </section>
            ))}
          </div>
        </div>
      </article>
      <section className="blog-cta">
        <div className="wrap blog-cta-grid">
          <div>
            <p className="section-kicker">Заявка</p>
            <h2>Оставьте номер</h2>
            <p>{post.ctaText}</p>
          </div>
          <LeadForm
            idPrefix="blog-post"
            submitLabel="Заказать звонок"
            note={post.ctaNote}
          />
        </div>
      </section>
    </main>
  );
}
