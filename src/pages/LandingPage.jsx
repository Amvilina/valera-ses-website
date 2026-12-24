import { Link } from "react-router-dom";
import { CERTS, PRICES, REVIEWS, TEAM } from "../data/site";
import { CallButton } from "../components/CallModal";
import { PhoneLink } from "../components/PhoneLink";
import LeadForm from "../components/LeadForm";
import RichText from "../components/RichText";
import Partners from "../components/Partners";
import Quiz from "../components/Quiz";
import ShotCarousel from "../components/ShotCarousel";
import { useCity } from "../lib/CityContext";

export default function LandingPage({ page }) {
  const { withCity } = useCity();
  return (
    <main id="content">
      {page.path !== "/" ? (
        <nav className="crumbs wrap" aria-label="Навигация">
          <ol>
            <li><Link to="/">Главная</Link></li>
            <li aria-current="page">{page.crumb}</li>
          </ol>
        </nav>
      ) : null}
      <section className="hero">
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <div className="hero-lead">
              <h1>{page.h1}</h1>
              <p className="hero-place">{page.cityLabel ?? "Москва и пригород"}</p>
            </div>
            <p className="hero-price">
              <span className="hero-price-sum">от 800 ₽</span>
              <span className="hero-guarantee">Гарантия 3 года</span>
            </p>
            <ul className="checks" role="list">
              <li>Расчет стоимости за 5 минут</li>
              <li>Специалист приедет в течение 2х часов</li>
              <li>Не нужно надолго покидать квартиру</li>
              <li>Работа только сертифицированными препаратами</li>
            </ul>
            <div className="hero-form">
              <LeadForm idPrefix="hero" doneText="Заявка принята. Перезвоним согласовать время." />
            </div>
          </div>
          <figure className="hero-visual">
            <img
              src="/assets/img/hero.webp"
              srcSet="/assets/img/hero-400.webp 400w, /assets/img/hero.webp 745w"
              sizes="(min-width: 64rem) min(38rem, 48vw), 100vw"
              alt="Специалист Гос СЭС в защитном костюме"
              width="745"
              height="1024"
              fetchPriority="high"
            />
          </figure>
        </div>
      </section>

      <section className="trust" aria-label="Коротко">
        <ul className="trust-list checks wrap" role="list">
          <li>Оплата по факту</li>
          <li>Безопасно для детей и животных</li>
          <li>Лицензия Роспотребнадзора</li>
          <li>Сертификаты на используемые препараты</li>
        </ul>
      </section>

      <section className="section" id="services" data-mark="Цены">
        <div className="wrap">
          <div className="section-head">
            <p className="section-kicker">Прайс</p>
            <h2>Сколько стоит обработка?</h2>
            <p>Вы заранее знаете стоимость работ. Цена зависит от площади помещения, степени заражения и выбранного метода обработки.</p>
          </div>
          <div className="price-board price-board--scroll" id="price">
            {PRICES.map((card) => (
              <article className="price-row mark-frame" key={card.title}>
                <p className="price-kind">{card.kind}</p>
                <h3>{card.title}</h3>
                <p className="amount">{card.amount}</p>
                <ul className="price-list" role="list">
                  {card.rows.map(([label, value]) => (
                    <li key={label}><span>{label}</span><b>{value}</b></li>
                  ))}
                </ul>
                <figure className="price-shot">
                  <img
                    src={card.img}
                    srcSet={`${card.img.replace(".webp", "-640.webp")} 640w, ${card.img} 1200w`}
                    sizes="(min-width: 56rem) 22rem, 80vw"
                    alt={card.alt}
                    width="1200"
                    height="800"
                    loading="lazy"
                  />
                </figure>
                <CallButton className="btn btn-ghost" plan={card.plan}>
                  Узнать цену<span className="btn-off" aria-hidden="true">−10%</span>
                </CallButton>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="certs">
        <div className="wrap">
          <div className="section-head">
            <p className="section-kicker">Документы</p>
            <h2>Сертификаты на препараты</h2>
          </div>
          <ShotCarousel items={CERTS} lightboxId="cert-view" label="Просмотр сертификата" />
        </div>
      </section>

      <section className="process" id="process">
        <div className="process-bg" aria-hidden="true">
          <img
            src="/assets/img/process.webp"
            srcSet="/assets/img/process-400.webp 400w, /assets/img/process.webp 683w"
            sizes="100vw"
            alt=""
            width="683"
            height="1024"
            loading="lazy"
          />
        </div>
        <div className="wrap process-copy">
          <p className="section-kicker">Этапы</p>
          <h2>Как проходит обработка</h2>
          <ol className="process-list">
            {page.process.map(([title, text], index) => (
              <li key={title}>
                <span className="process-num" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                <div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section" id="why" data-mark="СЭС">
        <div className="wrap">
          <div className="section-head">
            <p className="section-kicker">Преимущества</p>
            <h2>Почему выбирают нас?</h2>
          </div>
          <ul className="reasons-list" role="list">
            {page.reasons.map(([icon, title, text]) => (
              <li key={title}>
                <div className="reasons-head">
                  <img src={`/assets/img/icons/${icon}.webp`} alt="" width="48" height="48" loading="lazy" />
                  <h3>{title}</h3>
                </div>
                <p>{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Quiz />

      <section className="lead" id="lead">
        <div className="wrap lead-grid">
          <h2>Заполните форму и зафиксируйте скидку <span className="lead-off">10%</span></h2>
          <LeadForm
            idPrefix="lead"
            showName
            rowClass="is-lead"
            doneText="Заявка принята. Перезвоним и зафиксируем скидку."
          />
        </div>
      </section>

      <section className="section team" id="team">
        <div className="wrap">
          <div className="section-head">
            <p className="section-kicker">Команда</p>
            <h2>Работают профессионалы</h2>
          </div>
          <ul className="team-list" role="list">
            {TEAM.map((person) => (
              <li key={person.name}>
                <figure className="team-card">
                  <img
                    className={person.cls}
                    src={person.img}
                    srcSet={`${person.img.replace(".webp", "-512.webp")} 512w, ${person.img} ${person.w}w`}
                    sizes="(min-width: 70rem) 18rem, 45vw"
                    alt={person.alt}
                    width={person.w}
                    height={person.h}
                    loading="lazy"
                  />
                  <figcaption>
                    <p className="team-years">{person.years}</p>
                    <h3>{person.name}</h3>
                    <p>{person.role}</p>
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="reviews" id="reviews" data-mark="«">
        <div className="wrap">
          <div className="section-head">
            <p className="section-kicker">Клиенты</p>
            <h2>Отзывы клиентов</h2>
          </div>
          <ShotCarousel items={REVIEWS} lightboxId="review-view" label="Просмотр отзыва" className="reviews-carousel" />
        </div>
      </section>

      <section className="section partners" aria-labelledby="partners-title">
        <div className="wrap">
          <div className="section-head">
            <p className="section-kicker">Нам доверяют</p>
            <h2 id="partners-title">Компании с кем мы сотрудничаем</h2>
          </div>
        </div>
        <Partners />
      </section>

      <section className="section faq" id="faq">
        <div className="wrap faq-grid">
          <div className="faq-intro">
            <p className="section-kicker">FAQ</p>
            <h2>{page.faqTitle}</h2>
            <figure className="faq-shot">
              <img
                src="/assets/img/faq.webp"
                srcSet="/assets/img/faq-640.webp 640w, /assets/img/faq.webp 1024w"
                sizes="(min-width: 64rem) 24rem, 90vw"
                alt="Специалист со средством защиты"
                width="1024"
                height="768"
                loading="lazy"
              />
            </figure>
            <p>Не нашли ответа на свой вопрос? Напишите и мы перезвоним для бесплатной консультации.</p>
            <CallButton>
              Получить консультацию<span className="btn-off" aria-hidden="true">−10%</span>
            </CallButton>
          </div>
          <div className="faq-list">
            {page.faq.map(([q, a]) => (
              <details key={q}>
                <summary>{q}</summary>
                <p><RichText text={a} /></p>
              </details>
            ))}
            {page.related?.length ? (
              <nav className="faq-related" aria-label="По теме">
                {page.related.map(([href, label]) => (
                  <Link key={href} to={withCity(href)}>{label}</Link>
                ))}
              </nav>
            ) : null}
          </div>
        </div>
      </section>

      <section className="section contacts" id="contacts">
        <div className="wrap contacts-grid">
          <div className="contacts-copy">
            <div className="section-head">
              <p className="section-kicker">Контакты</p>
              <h2>Офис в Москве</h2>
            </div>
            <address className="contacts-address">
              <p>Москва, ул. Берёзовая аллея, 7Б</p>
              <p className="contacts-metro">ст. м. Ботанический сад</p>
            </address>
            <p><PhoneLink className="contacts-phone" /></p>
            <p className="contacts-hours">Работаем 24/7</p>
          </div>
          <div className="contacts-map">
            <img
              src="/assets/img/office-map.webp"
              srcSet="/assets/img/office-map-640.webp 640w, /assets/img/office-map.webp 1024w"
              sizes="(min-width: 64rem) 42rem, 90vw"
              alt="Офис на карте: Москва, ул. Берёзовая аллея, 7Б"
              width="1024"
              height="653"
              loading="lazy"
            />
          </div>
        </div>
      </section>
    </main>
  );
}
