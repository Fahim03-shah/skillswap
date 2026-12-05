import { useMemo, useState } from "react";
import useSkills from "../../hooks/useSkills";
import Loader from "../Loader";
import SkillCard from "./SkillCard";
import SectionHeader from "./SectionHeader";

const PopularSkills = () => {
  const { skills, loading, error } = useSkills();
  const [active, setActive] = useState("All");

  const categories = useMemo(() => ["All", ...new Set(skills.map((s) => s.category))], [skills]);
  const shown = active === "All" ? skills : skills.filter((s) => s.category === active);

  return (
    <section id="popular" className="container-x scroll-mt-24 pt-24">
      <SectionHeader
        eyebrow="Popular skills"
        title="Learn something new this week"
        subtitle="Hand-picked sessions from trusted local providers, loved by our community."
      />

      {!loading && !error && (
        <div className="-mt-4 mb-8 flex flex-wrap gap-2" data-aos="fade-up">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setActive(c)}
              className={`rounded-full border px-4 py-1.5 text-sm font-medium transition ${
                active === c
                  ? "border-ink bg-ink text-white"
                  : "border-stone-300 bg-white text-stone-600 hover:border-ink"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      )}

      {loading && <Loader />}
      {error && <p className="text-red-600">{error}</p>}

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {shown.map((skill, i) => (
          <SkillCard key={skill.skillId} skill={skill} index={i} />
        ))}
      </div>
    </section>
  );
};

export default PopularSkills;
