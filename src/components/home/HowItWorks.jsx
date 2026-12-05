import { HiOutlineSearch, HiOutlineCalendar, HiOutlineAcademicCap, HiOutlineStar } from "react-icons/hi";
import SectionHeader from "./SectionHeader";

const steps = [
  {
    icon: <HiOutlineSearch />,
    title: "Browse skills",
    text: "Search listings by category, price and rating to find the right local teacher.",
  },
  {
    icon: <HiOutlineCalendar />,
    title: "Book a session",
    text: "Pick an open slot and send a booking request with just your name and email.",
  },
  {
    icon: <HiOutlineAcademicCap />,
    title: "Learn together",
    text: "Meet in person or online and learn at your own pace with a real human.",
  },
  {
    icon: <HiOutlineStar />,
    title: "Rate & share",
    text: "Leave a rating to help others — then offer a skill of your own in return.",
  },
];

const HowItWorks = () => (
  <section id="how-it-works" className="scroll-mt-24 pt-24">
    <div className="container-x">
      <div className="rounded-3xl bg-ink px-6 py-16 text-white sm:px-12">
        <SectionHeader
          center
          eyebrow="How it works"
          title="Four simple steps to start swapping"
        />
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <div key={s.title} data-aos="fade-up" data-aos-delay={i * 120} className="relative">
              <span className="absolute -top-3 right-2 font-display text-6xl font-extrabold text-white/5">
                0{i + 1}
              </span>
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-500 text-2xl">
                {s.icon}
              </div>
              <h3 className="mt-5 text-lg font-bold">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-stone-400">{s.text}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default HowItWorks;
