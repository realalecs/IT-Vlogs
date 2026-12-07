import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import AuthCard from "../components/AuthCard.jsx";
import TextInput from "../components/TextInput.jsx";
import { useAuth } from "../context/authContext.js";
import { LAST_EMAIL_KEY } from "../context/AuthProvider.jsx";
import mailIcon from "../assets/Group.png";
import lockIcon from "../assets/lokc.png";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const justRegistered = location.state?.registered;

  const [email, setEmail] = useState(() => location.state?.email || localStorage.getItem(LAST_EMAIL_KEY) || "");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [info, setInfo] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setInfo("");
    if (!email.trim() || !password) {
      setError("Completeaza email-ul si parola");
      return;
    }
    setLoading(true);
    try {
      await login(email, password);
      navigate(location.state?.from || "/profile", { replace: true });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthCard
      title={
        <>
          Bine ai revenit
          <br />
          influencer IT!
        </>
      }
      onSubmit={handleSubmit}
    >
      {justRegistered && !error && (
        <p className="form-msg form-msg--success" role="status">
          Cont creat cu succes! Acum te poti loga.
        </p>
      )}
      <TextInput
        icon={mailIcon}
        label="E-mail"
        type="email"
        autoComplete="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <TextInput
        icon={lockIcon}
        label="Password"
        type="password"
        autoComplete="current-password"
        autoFocus={Boolean(email)}
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      {error && (
        <p className="form-msg form-msg--error" role="alert">
          {error}
        </p>
      )}
      {info && (
        <p className="form-msg form-msg--success" role="status">
          {info}
        </p>
      )}

      <div className="auth-card__actions">
        <button className="btn btn--lg" type="submit" disabled={loading}>
          {loading ? "Se logheaza..." : "Log in"}
        </button>
        <button
          type="button"
          className="auth-card__link"
          onClick={() => setInfo("Resetarea parolei nu este disponibila inca. Contacteaza un admin.")}
        >
          Forgot password
        </button>
        <p className="auth-card__small">
          No account? Press here to <Link to="/register">sign up</Link>.
        </p>
      </div>
    </AuthCard>
  );
}
