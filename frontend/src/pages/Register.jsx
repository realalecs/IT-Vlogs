import { useState } from "react";
import { useNavigate } from "react-router-dom";
import AuthCard from "../components/AuthCard.jsx";
import TextInput from "../components/TextInput.jsx";
import { useAuth } from "../context/authContext.js";
import { validateRegister } from "../validation.js";
import personIcon from "../assets/fullnameIcon.png";
import phoneIcon from "../assets/phone (1).png";
import mailIcon from "../assets/Group.png";
import lockIcon from "../assets/lokc.png";

const EMPTY = { name: "", phone: "", email: "", password: "", confirmPassword: "" };

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState("");
  const [loading, setLoading] = useState(false);

  const field = (key) => ({
    value: form[key],
    error: errors[key],
    onChange: (e) => {
      setForm((f) => ({ ...f, [key]: e.target.value }));
      if (errors[key]) setErrors((er) => ({ ...er, [key]: undefined }));
    },
  });

  async function handleSubmit(e) {
    e.preventDefault();
    setFormError("");
    const found = validateRegister(form);
    setErrors(found);
    if (Object.keys(found).length) return;

    setLoading(true);
    try {
      const user = await register(form);
      navigate("/login", { state: { registered: true, email: user.email } });
    } catch (err) {
      setErrors(err.errors || {});
      setFormError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthCard title="Pregatit sa devii influencer IT?" onSubmit={handleSubmit}>
      <TextInput icon={personIcon} label="Full name" autoComplete="name" {...field("name")} />
      <TextInput icon={phoneIcon} label="Telephone" type="tel" autoComplete="tel" {...field("phone")} />
      <TextInput icon={mailIcon} label="E-mail" type="email" autoComplete="email" {...field("email")} />
      <TextInput icon={lockIcon} label="Password" type="password" autoComplete="new-password" {...field("password")} />
      <TextInput icon={lockIcon} label="Confirm Password" type="password" autoComplete="new-password" {...field("confirmPassword")} />

      {formError && (
        <p className="form-msg form-msg--error" role="alert">
          {formError}
        </p>
      )}

      <div className="auth-card__actions">
        <button className="btn btn--lg" type="submit" disabled={loading}>
          {loading ? "Se creeaza..." : "Sign up"}
        </button>
      </div>
    </AuthCard>
  );
}
