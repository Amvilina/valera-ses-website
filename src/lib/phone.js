export const formatPhone = (digits) => {
  let next = "+7";
  if (digits.length > 1) next += ` (${digits.slice(1, 4)}`;
  if (digits.length >= 4) next += ")";
  if (digits.length > 4) next += ` ${digits.slice(4, 7)}`;
  if (digits.length > 7) next += `-${digits.slice(7, 9)}`;
  if (digits.length > 9) next += `-${digits.slice(9, 11)}`;
  return next;
};

export const toDigits = (value) => {
  let digits = value.replace(/\D/g, "");
  if (digits.startsWith("8")) digits = `7${digits.slice(1)}`;
  if (digits && !digits.startsWith("7")) digits = `7${digits}`;
  return digits.slice(0, 11);
};

export const isPhoneComplete = (value) => {
  const digits = value.replace(/\D/g, "");
  return digits.length === 11 && digits.startsWith("7");
};
