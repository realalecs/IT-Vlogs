import { useId } from "react";
import "./TextInput.css";

/**
 * Underlined input with an icon on the left (Figma sign up / login style).
 * Generalised from the old pages/sign_up/input/input.jsx ("InputObraznic").
 */
export default function TextInput({ icon, label, error, multiline = false, className = "", ...inputProps }) {
  const id = useId();
  const errId = `${id}-err`;
  const Field = multiline ? "textarea" : "input";
  return (
    <div className={"tinput " + (error ? "tinput--error " : "") + className}>
      <div className="tinput__row">
        {icon && <img src={icon} alt="" className="tinput__icon" />}
        <label htmlFor={id} className="sr-only">
          {label}
        </label>
        <Field
          id={id}
          placeholder={label}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errId : undefined}
          {...inputProps}
        />
      </div>
      {error && (
        <p id={errId} className="tinput__error" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

/** Labelled underline field used in the modals ("Video name:", "Description:", "Tags:"). */
export function LabeledField({ label, error, multiline = false, ...inputProps }) {
  const id = useId();
  const Field = multiline ? "textarea" : "input";
  return (
    <div className={"lfield" + (error ? " lfield--error" : "")}>
      <label htmlFor={id}>{label}</label>
      <Field id={id} aria-invalid={Boolean(error)} {...inputProps} />
      {error && (
        <p className="tinput__error" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
