import { PHONE, PHONE_TEL } from "../data/site";
import { notifyPhoneClick } from "../lib/phone-click";

export function PhoneLink({ className, children = PHONE }) {
  return (
    <a
      className={className}
      href={PHONE_TEL}
      onClick={() => {
        void notifyPhoneClick();
      }}
    >
      {children}
    </a>
  );
}