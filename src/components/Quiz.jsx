import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { QUIZ_KEYS, QUIZ_STEPS } from "../data/site";
import { isPhoneComplete } from "../lib/phone";
import { sendLead } from "../lib/lead";
import PhoneField from "./PhoneField";

export default function Quiz() {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [phone, setPhone] = useState("");
  const [name, setName] = useState("");
  const [consent, setConsent] = useState(false);
  const [error, setError] = useState("");
  const [nameInvalid, setNameInvalid] = useState(false);
  const [phoneInvalid, setPhoneInvalid] = useState(false);
  const [sending, setSending] = useState(false);

  const note = answers.map((value, index) => `${QUIZ_KEYS[index]}: ${value}`).join("\n");

  const start = () => {
    setOpen(true);
    setStep(0);
    setAnswers([]);
    setPhone("");
    setName("");
    setConsent(false);
    setError("");
    setNameInvalid(false);
    setPhoneInvalid(false);
    setSending(false);
  };

  const close = () => {
    setOpen(false);
    setStep(0);
    setAnswers([]);
  };

  const pick = (value) => {
    const next = answers.slice(0, step);
    next[step] = value;
    setAnswers(next);
    setStep(step + 1);
  };

  const back = () => {
    if (step === 0) {
      close();
      return;
    }
    setAnswers(answers.slice(0, step - 1));
    setStep(step - 1);
  };

  const onSubmit = async (event) => {
    event.preventDefault();
    if (!name.trim()) {
      setNameInvalid(true);
      setError("Укажите имя");
      return;
    }
    if (!consent) {
      setError("Нужно согласие на обработку данных");
      return;
    }
    if (!isPhoneComplete(phone)) {
      setPhoneInvalid(true);
      setError("Введите номер полностью, 11 цифр");
      return;
    }
    setSending(true);
    try {
      await sendLead({ phone, name, note });
      navigate("/spasibo.html");
    } catch {
      setError("Не отправилось. Позвоните нам");
      setSending(false);
    }
  };

  return (
    <section className={`quiz${open ? " is-open" : ""}`}>
      <div className="quiz-bg" aria-hidden="true">
        <img
          src="/assets/img/quiz-treatment.webp"
          srcSet="/assets/img/quiz-treatment-800.webp 800w, /assets/img/quiz-treatment.webp 1280w"
          sizes="100vw"
          alt=""
          width="1280"
          height="720"
          loading="lazy"
        />
      </div>
      <div className={`wrap quiz-grid${open ? " is-off" : ""}`}>
        <div className="quiz-side">
          <button className="btn quiz-start" type="button" onClick={start}>Рассчитать стоимость</button>
          <ul className="quiz-points" role="list">
            <li>Официальная СЭС!</li>
            <li>Гарантия 3 года!</li>
          </ul>
        </div>
        <div className="quiz-copy">
          <h2>
            Рассчитайте стоимость
            <span className="quiz-offer">онлайн - получите скидку</span>
            <span className="quiz-off">10%</span>
          </h2>
        </div>
      </div>
      <div className={`wrap quiz-panel${open ? "" : " is-off"}`}>
        <button className="quiz-back" type="button" onClick={back}>
          <img src="/assets/img/quiz/back.svg" alt="" width="24" height="24" />
          Назад
        </button>
        {QUIZ_STEPS.map((item, index) => (
          <div className={`quiz-step${step === index ? "" : " is-off"}`} key={item.title}>
            <h3 tabIndex={-1}>{item.title}</h3>
            <div className="quiz-options">
              {item.options.map(([label, icon]) => (
                <button className="quiz-option" type="button" key={label} onClick={() => pick(label)}>
                  <img src={`/assets/img/quiz/${icon}.svg`} alt="" width="48" height="48" />
                  <span>{label}</span>
                </button>
              ))}
            </div>
          </div>
        ))}
        <form className={`quiz-form quiz-step${step === QUIZ_STEPS.length ? "" : " is-off"}`} action="#" method="post" noValidate onSubmit={onSubmit}>
          <h3 tabIndex={-1}>Куда отправить расчёт?</h3>
          <input type="hidden" name="note" value={note} />
          <div className="quiz-body">
            <div className="quiz-fields">
              <div className="field">
                <label htmlFor="quiz-phone">Номер телефона</label>
                <PhoneField
                  id="quiz-phone"
                  value={phone}
                  invalid={phoneInvalid}
                  onChange={(next) => {
                    setPhone(next);
                    setPhoneInvalid(false);
                  }}
                />
              </div>
              <div className="field">
                <label htmlFor="quiz-name">Ваше имя</label>
                <input
                  id="quiz-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  value={name}
                  className={nameInvalid ? "is-invalid" : undefined}
                  onChange={(event) => {
                    setName(event.target.value);
                    setNameInvalid(false);
                  }}
                />
              </div>
            </div>
            <label className="quiz-consent">
              <input
                type="checkbox"
                name="consent"
                checked={consent}
                onChange={(event) => {
                  setConsent(event.target.checked);
                  setError("");
                }}
              />
              <span>
                Я согласен(-на) на обработку <Link to="/soglasie.html">персональных данных</Link> и с{" "}
                <Link to="/privacy.html">политикой конфиденциальности</Link>
              </span>
            </label>
            {error ? <p className="form-error">{error}</p> : <p className="form-error" hidden></p>}
            <button className={`btn btn-primary${sending ? " is-sending" : ""}`} type="submit" disabled={sending}>
              {sending ? "отправка..." : "Отправить"}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
