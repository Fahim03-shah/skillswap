import { Link } from "react-router-dom";

const Logo = ({ light = false }) => (
  <Link to="/" className="flex items-center gap-2" aria-label="SkillSwap home">
    <img src="/logo.svg" alt="" className="h-9 w-9" />
    <span className={`font-display text-xl font-extrabold ${light ? "text-white" : "text-ink"}`}>
      Skill<span className="text-brand-500">Swap</span>
    </span>
  </Link>
);

export default Logo;
