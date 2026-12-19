import { useRef } from "react";
import { formatPhone, toDigits } from "../lib/phone";

export default function PhoneField({ id, value, invalid, onChange }) {
  const prevDigits = useRef("");

  const apply = (digits) => {
    prevDigits.current = digits;
    onChange(digits && digits !== "7" ? formatPhone(digits) : digits ? "+7" : "");
  };

  return (
    <input
      id={id}
      name="phone"
      type="tel"
      inputMode="tel"
      autoComplete="tel"
      maxLength={18}
      placeholder="+7 (___) ___-__-__"
      required
      value={value}
      className={invalid ? "is-invalid" : undefined}
      onFocus={() => {
        if (!value) {
          prevDigits.current = "7";
          onChange("+7");
        }
      }}
      onKeyDown={(event) => {
        if (event.key !== "Backspace" || event.target.selectionStart !== event.target.selectionEnd) return;
        const pos = event.target.selectionStart ?? 0;
        if (pos === 0) return;
        const removed = value[pos - 1];
        if (/\d/.test(removed)) return;
        event.preventDefault();
        const digits = toDigits(value);
        apply(digits.length > 1 ? digits.slice(0, -1) : "7");
      }}
      onChange={(event) => {
        if (!event.target.value.trim()) {
          prevDigits.current = "";
          onChange("");
          return;
        }
        let digits = toDigits(event.target.value);
        const native = event.nativeEvent;
        const deleting = native.inputType === "deleteContentBackward" || native.inputType === "deleteContentForward";
        if (deleting && digits.length >= prevDigits.current.length && prevDigits.current.length > 1) {
          digits = prevDigits.current.slice(0, -1);
        }
        apply(!digits || digits === "7" ? "7" : digits);
      }}
    />
  );
}
