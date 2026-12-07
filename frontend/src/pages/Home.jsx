import { Link } from "react-router-dom";
import { useAuth } from "../context/authContext.js";
import { ART } from "../components/art.js";
import { ItLogo } from "../components/Icons.jsx";
import "./Home.css";

/** Figma "homepage nelogat / logat Desktop". */
export default function Home() {
  const { isLoggedIn, user } = useAuth();

  return (
    <main className="page home">
      <section className="home__hero" aria-labelledby="home-title">
        <div className="home__frame" aria-hidden />
        <img src={ART.turtle} alt="" className="home__art home__art--turtle" />
        <img src={ART.phone} alt="" className="home__art home__art--phone" />
        <img src={ART.characters} alt="" className="home__art home__art--characters" />

        <div className="home__brand">
          <ItLogo color="var(--blue)" className="home__logo" />
          <h1 id="home-title" className="home__wordmark">
            VLOGS
          </h1>
        </div>
      </section>

      <section className="home__band">
        {isLoggedIn ? (
          <p>
            Ai intrat în cont{user?.name ? `, ${user.name.split(" ")[0]}` : ""}! Hatz cu vlog
          </p>
        ) : (
          <p>
            Bine ai venit la platforma de vloguri a<br className="home__br" /> departamentului de IT!
          </p>
        )}
        <div className="home__cta">
          <Link to="/search" className="btn">
            Vezi vlogurile
          </Link>
          {isLoggedIn ? (
            <Link to="/profile" className="btn btn--ghost">
              Posteaza un vlog
            </Link>
          ) : (
            <Link to="/register" className="btn btn--ghost">
              Creeaza cont
            </Link>
          )}
        </div>
      </section>

      <section className="home__second" aria-hidden>
        <img src={ART.phone} alt="" className="home__art home__art--phone2" />
        <img src={ART.turtle} alt="" className="home__art home__art--turtle2" />
        <img src={ART.characters} alt="" className="home__art home__art--characters2" />
      </section>
    </main>
  );
}
