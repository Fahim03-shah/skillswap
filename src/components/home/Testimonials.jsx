import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import { FaQuoteLeft, FaStar } from "react-icons/fa";
import SectionHeader from "./SectionHeader";

// Extra section: learner stories + community stats
const reviews = [
  {
    name: "Ayesha R.",
    role: "Learned Guitar",
    text: "I always wanted to play guitar but classes felt intimidating. Alex made it fun and I played my first song in two weeks!",
    avatar: "https://i.pravatar.cc/120?img=5",
  },
  {
    name: "Karim U.",
    role: "Learned React",
    text: "Tanvir helped me fix my portfolio project in one evening. Way more useful than hours of videos.",
    avatar: "https://i.pravatar.cc/120?img=14",
  },
  {
    name: "Mitu S.",
    role: "Learned Yoga",
    text: "The morning yoga sessions changed my routine completely. Friendly group and very affordable.",
    avatar: "https://i.pravatar.cc/120?img=32",
  },
  {
    name: "Jubayer H.",
    role: "Learned Cooking",
    text: "Swapped my Excel skills for cooking lessons. Best trade I have ever made — my family agrees!",
    avatar: "https://i.pravatar.cc/120?img=59",
  },
];

const stats = [
  { value: "2,400+", label: "Active learners" },
  { value: "350+", label: "Local providers" },
  { value: "40+", label: "Skill categories" },
  { value: "4.8★", label: "Average rating" },
];

const Testimonials = () => (
  <section className="container-x pt-24">
    <SectionHeader
      eyebrow="Learner stories"
      title="Real people, real progress"
      subtitle="What our community says after swapping skills on SkillSwap."
    />

    <div className="mb-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
      {stats.map((s, i) => (
        <div key={s.label} data-aos="fade-up" data-aos-delay={i * 80} className="card p-6 text-center">
          <p className="font-display text-3xl font-extrabold text-brand-600">{s.value}</p>
          <p className="mt-1 text-sm text-stone-500">{s.label}</p>
        </div>
      ))}
    </div>

    <div data-aos="fade-up">
      <Swiper
        modules={[Autoplay, Pagination]}
        spaceBetween={24}
        autoplay={{ delay: 4000 }}
        pagination={{ clickable: true }}
        breakpoints={{ 0: { slidesPerView: 1 }, 768: { slidesPerView: 2 }, 1024: { slidesPerView: 3 } }}
        className="testimonials !pb-12"
      >
        {reviews.map((r) => (
          <SwiperSlide key={r.name} className="!h-auto">
            <div className="card flex h-full flex-col p-6">
              <FaQuoteLeft className="text-2xl text-brand-300" />
              <p className="mt-4 flex-1 text-stone-600">{r.text}</p>
              <div className="mt-6 flex items-center gap-3">
                <img src={r.avatar} alt={r.name} className="h-11 w-11 rounded-full object-cover" />
                <div>
                  <p className="font-semibold">{r.name}</p>
                  <p className="text-xs text-stone-500">{r.role}</p>
                </div>
                <div className="ml-auto flex text-xs text-brand-500">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <FaStar key={i} />
                  ))}
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  </section>
);

export default Testimonials;
