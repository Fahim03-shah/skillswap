import { useEffect, useState } from "react";
import { FaStar } from "react-icons/fa";
import SectionHeader from "./SectionHeader";
import Avatar from "../Avatar";

const TopProviders = () => {
  const [providers, setProviders] = useState([]);

  useEffect(() => {
    fetch("/providers.json")
      .then((res) => res.json())
      .then(setProviders)
      .catch(() => setProviders([]));
  }, []);

  return (
    <section className="container-x pt-24">
      <SectionHeader
        eyebrow="Top rated providers"
        title="Meet our community favourites"
        subtitle="Consistently five-star teachers who make learning feel easy."
      />
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {providers.map((p, i) => (
          <div
            key={p.id}
            data-aos="zoom-in"
            data-aos-delay={i * 100}
            className="card flex flex-col items-center p-6 text-center transition hover:shadow-lg"
          >
            <Avatar
              user={{ photoURL: p.avatar, displayName: p.name }}
              className="h-24 w-24 ring-4 ring-brand-100"
            />
            <h3 className="mt-4 text-lg font-bold">{p.name}</h3>
            <p className="text-sm text-stone-500">{p.skill}</p>
            <div className="mt-4 flex w-full justify-around border-t border-stone-100 pt-4 text-sm">
              <span className="flex items-center gap-1 font-semibold">
                <FaStar className="text-brand-500" /> {p.rating}
              </span>
              <span className="text-stone-500">
                <b className="text-ink">{p.sessions}</b> sessions
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default TopProviders;
