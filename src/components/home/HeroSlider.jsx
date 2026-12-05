import { Link } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade, Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/navigation";
import "swiper/css/pagination";

const slides = [
  {
    title: "Learn anything from your neighbours",
    text: "Guitar, coding, yoga, languages — discover people near you who love to teach what they know.",
    image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=1600&q=80",
    cta: "Explore skills",
    to: "#popular",
  },
  {
    title: "Teach what you love, earn on your terms",
    text: "List your skill in minutes, set your own price and fill your slots with motivated local learners.",
    image: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=1600&q=80",
    cta: "Get started",
    to: "/signup",
  },
  {
    title: "Swap skills, build community",
    text: "Trade a cooking class for a photography lesson. Real people, real connections, right around the corner.",
    image: "https://images.unsplash.com/photo-1528605248644-14dd04022da1?w=1600&q=80",
    cta: "How it works",
    to: "#how-it-works",
  },
];

const HeroSlider = () => (
  <section className="container-x pt-6">
    <Swiper
      modules={[Autoplay, EffectFade, Navigation, Pagination]}
      effect="fade"
      loop
      autoplay={{ delay: 5000, disableOnInteraction: false }}
      pagination={{ clickable: true }}
      navigation
      className="overflow-hidden rounded-3xl"
    >
      {slides.map((s) => (
        <SwiperSlide key={s.title}>
          <div
            className="relative flex h-[440px] items-center bg-stone-800 bg-cover bg-center sm:h-[520px]"
            style={{ backgroundImage: `url(${s.image})` }}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent" />
            <div className="relative max-w-xl px-6 text-white sm:px-14">
              <span className="mb-4 inline-block rounded-full bg-brand-500/90 px-3 py-1 text-xs font-semibold uppercase tracking-wider">
                SkillSwap
              </span>
              <h1 className="animate__animated animate__fadeInUp text-4xl font-extrabold leading-tight sm:text-5xl">
                {s.title}
              </h1>
              <p className="animate__animated animate__fadeInUp animate__delay-1s mt-4 text-stone-200 sm:text-lg">
                {s.text}
              </p>
              {s.to.startsWith("#") ? (
                <a href={s.to} className="btn-primary mt-8">
                  {s.cta}
                </a>
              ) : (
                <Link to={s.to} className="btn-primary mt-8">
                  {s.cta}
                </Link>
              )}
            </div>
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  </section>
);

export default HeroSlider;
