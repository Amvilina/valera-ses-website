import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { isPhoneComplete } from "../lib/phone";
import { sendLead } from "../lib/lead";
import PhoneField from "./PhoneField";

export default function LeadForm({
  idPrefix,
  showName = false,
  namePlaceholder = "Иван Иванов",
  rowClass = "is-phone",
  doneText,
  plan = "",
  note = "",
  needConsent = false,
  submitLabel = "Отправить заявку",
  showOff = true,
}) {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [consent, setConsent] = useState(false);
  const [error, setError] = useState("");
  const [nameInvalid, setNameInvalid] = useState(false);
  const [phoneInvalid, setPhoneInvalid] = useState(false);
  const [sending, setSending] = useState(false);

  const onSubmit = async (event) => {
    event.preventDefault();
    if (showName && !name.trim()) {
      setNameInvalid(true);
      setError("Укажите имя");
      return;
    }
    if (needConsent && !consent) {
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
      await sendLead({ phone, name, plan, note });
      navigate("/spasibo.html");
    } catch {
      setError("Не отправилось. Позвоните нам");
      setSending(false);
    }
  };

  return (
    <div className="form-box">
      <form action="#" method="post" noValidate onSubmit={onSubmit}>
        {plan ? <input type="hidden" name="plan" value={plan} /> : null}
        {note ? <input type="hidden" name="note" value={note} /> : null}
        <div className={`form-row ${rowClass}`}>
          {showName ? (
            <div className="field">
              <label htmlFor={`${idPrefix}-name`}>Ваше имя</label>
              <input
                id={`${idPrefix}-name`}
                name="name"
                type="text"
                autoComplete="name"
                placeholder={namePlaceholder}
                required
                value={name}
                className={nameInvalid ? "is-invalid" : undefined}
                onChange={(event) => {
                  setName(event.target.value);
                  setNameInvalid(false);
                }}
              />
            </div>
          ) : null}
          <div className="field">
            <label htmlFor={`${idPrefix}-phone`}>Номер телефона</label>
            <PhoneField
              id={`${idPrefix}-phone`}
              value={phone}
              invalid={phoneInvalid}
              onChange={(next) => {
                setPhone(next);
                setPhoneInvalid(false);
              }}
            />
          </div>
          {needConsent ? null : (
            <button className={`btn btn-primary${sending ? " is-sending" : ""}`} type="submit" disabled={sending}>
              {sending ? "отправка..." : submitLabel}
              {showOff && !sending ? <span className="btn-off" aria-hidden="true">−10%</span> : null}
            </button>
          )}
        </div>
        {needConsent ? (
          <>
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
            <button className={`btn btn-primary${sending ? " is-sending" : ""}`} type="submit" disabled={sending}>
              {sending ? "отправка..." : submitLabel}
            </button>
          </>
        ) : null}
        {error ? <p className="form-error">{error}</p> : <p className="form-error" hidden></p>}
        {needConsent ? null : (
          <p className="form-note">
            Нажимая кнопку, вы соглашаетесь на обработку <Link to="/soglasie.html">персональных данных</Link> и с{" "}
            <Link to="/privacy.html">политикой конфиденциальности</Link>
          </p>
        )}
      </form>
      {doneText ? <p className="form-done" hidden>{doneText}</p> : null}
    </div>
  );
}
