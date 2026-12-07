import { PageBackdrop } from "./Illustrations.jsx";
import "./AuthCard.css";

/** Centered blue card over the illustrations (Register / Login). */
export default function AuthCard({ title, children, onSubmit }) {
  return (
    <main className="page auth-page">
      <PageBackdrop />
      <form className="auth-card" onSubmit={onSubmit} noValidate>
        <h1 className="auth-card__title">{title}</h1>
        {children}
      </form>
    </main>
  );
}
