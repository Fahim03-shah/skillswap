import { Link } from "react-router-dom";
import { FaStar } from "react-icons/fa";
import SafeImage from "../SafeImage";

const SkillCard = ({ skill, index = 0 }) => {
  const { skillId, skillName, rating, price, image, category, providerName } = skill;

  return (
    <article
      data-aos="fade-up"
      data-aos-delay={(index % 3) * 100}
      className="card group flex flex-col overflow-hidden transition duration-300 hover:-translate-y-1 hover:shadow-xl"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <SafeImage
          src={image}
          alt={skillName}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
        <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-ink backdrop-blur">
          {category}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-lg font-bold">{skillName}</h3>
        <p className="mt-1 text-sm text-stone-500">by {providerName}</p>
        <div className="mt-4 flex items-center justify-between">
          <span className="flex items-center gap-1 text-sm font-semibold">
            <FaStar className="text-brand-500" /> {rating}
          </span>
          <span className="text-lg font-extrabold">
            ${price}
            <span className="text-xs font-medium text-stone-500"> /session</span>
          </span>
        </div>
        <Link to={`/skills/${skillId}`} className="btn-dark mt-5 w-full">
          View Details
        </Link>
      </div>
    </article>
  );
};

export default SkillCard;
