import { InstagramIcon, FacebookIcon, YoutubeIcon, TwitchIcon } from "./Icons.jsx";
import "./Footer.css";

// TODO: verify these are the official LSAC accounts before the final submission.
const SOCIALS = [
  { label: "Instagram", href: "https://www.instagram.com/lsacbucuresti/", Icon: InstagramIcon },
  { label: "Facebook", href: "https://www.facebook.com/LSACBucuresti", Icon: FacebookIcon },
  { label: "YouTube", href: "https://www.youtube.com/@lsacbucuresti", Icon: YoutubeIcon },
  { label: "Twitch", href: "https://www.twitch.tv/lsacbucuresti", Icon: TwitchIcon },
];

const YEAR = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="footer">
      <ul className="footer__socials">
        {SOCIALS.map(({ label, href, Icon }) => (
          <li key={label}>
            <a href={href} target="_blank" rel="noreferrer" aria-label={label} title={label}>
              <Icon />
            </a>
          </li>
        ))}
      </ul>
      <p className="footer__copy">© {YEAR} LSAC · Departamentul de IT</p>
    </footer>
  );
}
