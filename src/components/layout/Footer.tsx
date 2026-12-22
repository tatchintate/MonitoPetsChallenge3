import { Link } from "react-router-dom";
import facebook from "../../assets/img/FacebookLogo.png";
import instagram from "../../assets/img/InstagramLogo.png";
import twitter from "../../assets/img/TwitterLogo.png";
import youtube from "../../assets/img/YouTubeLogo.png";
import logo from "../../assets/img/MonitoLogo.png";
import { NAV_LINKS } from "./navigation";
import Newsletter from "./Newsletter";

const SOCIALS = [
  { name: "Facebook", icon: facebook, href: "https://www.facebook.com" },
  { name: "Twitter", icon: twitter, href: "https://twitter.com" },
  { name: "Instagram", icon: instagram, href: "https://www.instagram.com" },
  { name: "YouTube", icon: youtube, href: "https://www.youtube.com" },
];

/** Footer : newsletter, liens, réseaux sociaux et mentions légales. */
export default function Footer() {
  return (
    <footer id="contact" className="scroll-mt-24 mt-10 rounded-t-[2.5rem] bg-linear-to-b from-secondary-40 to-peach pt-14 pb-8 md:pt-20">
      <div className="container-page">
        <Newsletter />

        <div className="mt-10 flex flex-col items-center justify-between gap-6 md:flex-row">
          <nav aria-label="Footer" className="flex flex-wrap justify-center gap-x-10 gap-y-3 md:gap-x-14">
            {NAV_LINKS.map((link) => (
              <Link key={link.to} to={link.to} className="text-body-lg font-medium text-neutral-100 hover:text-primary">
                {link.label}
              </Link>
            ))}
          </nav>
          <ul className="flex items-center gap-10">
            {SOCIALS.map((social) => (
              <li key={social.name}>
                <a href={social.href} target="_blank" rel="noopener noreferrer" aria-label={`Monito on ${social.name}`}>
                  <img src={social.icon} alt="" className="size-6 transition-transform hover:scale-110" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-10 flex flex-col items-center gap-6 border-t border-neutral-20 pt-10 text-body text-neutral-80 md:grid md:grid-cols-3">
          <p className="order-3 md:order-1">© 2022 Monito. All rights reserved.</p>
          <img src={logo} alt="Monito — Pets for Best" className="order-1 h-10 w-auto md:order-2 md:justify-self-center" />
          <div className="order-2 flex gap-8 md:order-3 md:justify-self-end">
            <Link to="/terms" className="hover:text-primary">
              Terms of Service
            </Link>
            <Link to="/privacy" className="hover:text-primary">
              Privacy Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
