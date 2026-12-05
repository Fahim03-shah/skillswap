import { useEffect } from "react";
import HeroSlider from "../components/home/HeroSlider";
import PopularSkills from "../components/home/PopularSkills";
import TopProviders from "../components/home/TopProviders";
import HowItWorks from "../components/home/HowItWorks";
import Testimonials from "../components/home/Testimonials";

const Home = () => {
  useEffect(() => {
    document.title = "SkillSwap – Local Skill Exchange";
  }, []);

  return (
    <>
      <HeroSlider />
      <PopularSkills />
      <TopProviders />
      <HowItWorks />
      <Testimonials />
    </>
  );
};

export default Home;
