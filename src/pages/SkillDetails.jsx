import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import toast from "react-hot-toast";
import { FaStar } from "react-icons/fa";
import { HiOutlineArrowLeft, HiOutlineMail, HiOutlineTag, HiOutlineUsers, HiOutlineUser } from "react-icons/hi";
import useSkills from "../hooks/useSkills";
import Loader from "../components/Loader";
import SafeImage from "../components/SafeImage";

const SkillDetails = () => {
  const { id } = useParams();
  const { skills, loading } = useSkills();
  const skill = skills.find((s) => String(s.skillId) === id);

  useEffect(() => {
    if (skill) document.title = `${skill.skillName} | SkillSwap`;
  }, [skill]);

  const handleBook = (e) => {
    e.preventDefault();
    const form = e.target;
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    if (!name || !email) {
      toast.error("Please fill in your name and email");
      return;
    }
    toast.success(`Session booked! ${skill.providerName} will contact you at ${email}.`);
    form.reset();
  };

  if (loading) return <Loader />;

  if (!skill) {
    return (
      <div className="container-x py-24 text-center">
        <h2 className="text-3xl font-bold">Skill not found</h2>
        <Link to="/" className="btn-primary mt-6">
          Back to home
        </Link>
      </div>
    );
  }

  const info = [
    { icon: <HiOutlineUser />, label: "Provider", value: skill.providerName },
    { icon: <HiOutlineMail />, label: "Email", value: skill.providerEmail },
    { icon: <HiOutlineTag />, label: "Category", value: skill.category },
    { icon: <HiOutlineUsers />, label: "Slots available", value: skill.slotsAvailable },
  ];

  return (
    <section className="container-x py-10">
      <Link to="/" className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-stone-500 hover:text-ink">
        <HiOutlineArrowLeft /> Back to skills
      </Link>

      <div className="grid gap-10 lg:grid-cols-5">
        <div className="lg:col-span-3" data-aos="fade-right">
          <SafeImage
            src={skill.image}
            alt={skill.skillName}
            className="aspect-[16/10] w-full rounded-3xl object-cover"
          />
          <div className="mt-8">
            <span className="rounded-full bg-brand-100 px-3 py-1 text-xs font-semibold text-brand-800">
              {skill.category}
            </span>
            <h1 className="mt-4 text-3xl font-extrabold sm:text-4xl">{skill.skillName}</h1>
            <div className="mt-3 flex flex-wrap items-center gap-4 text-sm text-stone-500">
              <span className="flex items-center gap-1 font-semibold text-ink">
                <FaStar className="text-brand-500" /> {skill.rating} rating
              </span>
              <span>Skill ID #{skill.skillId}</span>
            </div>
            <p className="mt-6 leading-relaxed text-stone-600">{skill.description}</p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {info.map((item) => (
                <div key={item.label} className="card flex items-center gap-4 p-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-xl text-brand-600">
                    {item.icon}
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs text-stone-500">{item.label}</p>
                    <p className="truncate font-semibold">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <aside className="lg:col-span-2" data-aos="fade-left">
          <div className="card sticky top-24 p-6 sm:p-8">
            <p className="text-sm text-stone-500">Price per session</p>
            <p className="font-display text-4xl font-extrabold">${skill.price}</p>
            <p className="mt-1 text-sm text-stone-500">
              Only <b className="text-ink">{skill.slotsAvailable}</b> slots left this week
            </p>

            <h2 className="mt-8 text-xl font-bold">Book a session</h2>
            <form onSubmit={handleBook} className="mt-4 space-y-4">
              <div>
                <label htmlFor="name" className="label">Name</label>
                <input id="name" name="name" type="text" required placeholder="Your full name" className="input" />
              </div>
              <div>
                <label htmlFor="email" className="label">Email</label>
                <input id="email" name="email" type="email" required placeholder="you@example.com" className="input" />
              </div>
              <button type="submit" className="btn-primary w-full py-3">
                Submit
              </button>
            </form>
          </div>
        </aside>
      </div>
    </section>
  );
};

export default SkillDetails;
