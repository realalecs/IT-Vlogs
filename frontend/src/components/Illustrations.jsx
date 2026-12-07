// Decorative artwork behind the pages (images come from ./art.js).
import { ART } from "./art.js";
import "./Illustrations.css";

const { turtle, phone, characters } = ART;

/** Background used on the auth / profile / search pages: turtle left, phone right, two characters bottom-left. */
export function PageBackdrop() {
  return (
    <div className="backdrop" aria-hidden>
      <img src={turtle} alt="" className="backdrop__turtle" />
      <img src={phone} alt="" className="backdrop__phone" />
      <img src={characters} alt="" className="backdrop__characters" />
    </div>
  );
}
