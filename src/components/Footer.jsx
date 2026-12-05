import { Link } from "react-router-dom";
import { FaFacebookF, FaGithub, FaInstagram, FaLinkedinIn } from "react-icons/fa";
import { HiOutlineMail, HiOutlineLocationMarker, HiOutlinePhone } from "react-icons/hi";
import Logo from "./Logo";

const socials = [
  { icon: <FaFacebookF />, href: "https://facebook.com", label: "Facebook" },
  { icon: <FaInstagram />, href: "https://instagram.com", label: "Instagram" },
  { icon: <FaLinkedinIn />, href: "https://linkedin.com", label: "LinkedIn" },
  { icon: <FaGithub />, href: "https://github.com", label: "GitHub" },
];

const Footer = () => (
  <footer className="mt-24 bg-ink text-stone-300">
    <div className="container-x grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
      <div>
        <Logo light />
        <p className="mt-4 text-sm leading-relaxed text-stone-400">
          Offer, learn and trade skills with people in your neighbourhood. Learning is better together.
        </p>
      </div>

      <div>
        <h4 className="mb-4 font-semibold text-white">Contact</h4>
        <ul className="space-y-3 text-sm">
          <li className="flex items-center gap-2">
            <HiOutlineMail className="text-brand-400" /> support@skillswap.com
          </li>
          <li className="flex items-center gap-2">
            <HiOutlinePhone className="text-brand-400" /> +880 1700-000000
          </li>
          <li className="flex items-center gap-2">
            <HiOutlineLocationMarker className="text-brand-400" /> Chattogram, Bangladesh
          </li>
        </ul>
      </div>

      <div>
        <h4 className="mb-4 font-semibold text-white">Quick links</h4>
        <ul className="space-y-3 text-sm">
          <li>
            <Link to="/" className="hover:text-white">Home</Link>
          </li>
          <li>
            <Link to="/profile" className="hover:text-white">My Profile</Link>
          </li>
          <li>
            <Link to="/privacy" className="hover:text-white">Privacy Policy</Link>
          </li>
        </ul>
      </div>

      <div>
        <h4 className="mb-4 font-semibold text-white">Follow us</h4>
        <div className="flex gap-3">
          {socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noreferrer"
              aria-label={s.label}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-stone-800 transition hover:bg-brand-500 hover:text-white"
            >
              {s.icon}
            </a>
          ))}
        </div>
      </div>
    </div>
    <div className="border-t border-stone-800 py-5 text-center text-xs text-stone-500">
      © {new Date().getFullYear()} SkillSwap. All rights reserved. ·{" "}
      <Link to="/privacy" className="hover:text-white">Privacy Policy</Link>
    </div>
  </footer>
);

export default Footer;
