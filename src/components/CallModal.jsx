import { createContext, useContext, useEffect, useRef, useState } from "react";
import LeadForm from "./LeadForm";
import { lockScroll, restoreScroll } from "../lib/scrollLock";

const CallContext = createContext(null);

export function CallProvider({ children }) {
  const dialog = useRef(null);
  const [plan, setPlan] = useState("");
  const [open, setOpen] = useState(false);

  const openCall = (nextPlan = "") => {
    setPlan(nextPlan);
    setOpen(true);
  };

  useEffect(() => {
    const node = dialog.current;
    if (!node) return;
    if (open && !node.open) {
      lockScroll();
      node.showModal();
      node.querySelector('input[name="name"]')?.focus({ preventScroll: true });
    }
    if (!open && node.open) node.close();
  }, [open]);

  useEffect(() => {
    const node = dialog.current;
    if (!node) return;
    const onClose = () => {
      setOpen(false);
      restoreScroll();
      requestAnimationFrame(() => restoreScroll());
    };
    node.addEventListener("close", onClose);
    return () => node.removeEventListener("close", onClose);
  }, []);

  return (
    <CallContext.Provider value={openCall}>
      {children}
      <dialog
        className="modal"
        id="call"
        aria-labelledby="call-title"
        ref={dialog}
        onClick={(event) => {
          if (event.target === dialog.current) dialog.current.close();
        }}
      >
        <button className="modal-close" type="button" aria-label="Закрыть" onClick={() => dialog.current?.close()}></button>
        <h2 id="call-title">Оставьте номер</h2>
        <div className="modal-deal">
          <span className="modal-deal-badge">−10%</span>
          <p className="modal-deal-text">Зафиксируем скидку 10% для заказа с сайта</p>
        </div>
        <p className="modal-lead">Перезвоним и согласуем время выезда.</p>
        {open ? (
          <LeadForm
            key={plan + String(open)}
            idPrefix="modal"
            showName
            rowClass=""
            plan={plan}
            doneText="Заявка принята. Перезвоним согласовать время."
          />
        ) : null}
      </dialog>
    </CallContext.Provider>
  );
}

export function useCall() {
  return useContext(CallContext);
}

export function CallButton({ className = "btn btn-primary", plan, children }) {
  const openCall = useCall();
  return (
    <a
      className={className}
      href="#call"
      onClick={(event) => {
        event.preventDefault();
        openCall(plan || "");
      }}
    >
      {children}
    </a>
  );
}
