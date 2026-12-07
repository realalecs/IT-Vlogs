const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_RE = /^\+?[0-9 ]{9,15}$/;

export const validName = (v) => (v.trim().length < 2 ? "Numele trebuie sa aiba minim 2 caractere" : null);
export const validPhone = (v) => (!PHONE_RE.test(v.trim()) ? "Numar de telefon invalid" : null);
export const validEmail = (v) => (!EMAIL_RE.test(v.trim()) ? "Email invalid" : null);

export function validateRegister(f) {
  const errors = {};
  const add = (k, msg) => msg && (errors[k] = msg);
  add("name", validName(f.name));
  add("phone", validPhone(f.phone));
  add("email", validEmail(f.email));
  if (f.password.length < 6) errors.password = "Parola trebuie sa aiba minim 6 caractere";
  if (!f.confirmPassword) errors.confirmPassword = "Confirma parola";
  else if (f.password !== f.confirmPassword) errors.confirmPassword = "Parolele nu coincid";
  return errors;
}
