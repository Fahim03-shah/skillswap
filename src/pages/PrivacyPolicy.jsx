import { useEffect } from "react";

const sections = [
  {
    title: "Information we collect",
    text: "When you create an account we store your name, email address and profile photo URL through Firebase Authentication. Booking requests only use the name and email you enter in the form.",
  },
  {
    title: "How we use it",
    text: "Your information is used to sign you in, personalise your profile and let skill providers contact you about sessions you book. We never sell your data.",
  },
  {
    title: "Cookies & storage",
    text: "Firebase keeps you signed in using secure browser storage. You can sign out at any time to clear your session.",
  },
  {
    title: "Your choices",
    text: "You can update your name and photo from the My Profile page, or contact support@skillswap.com to delete your account.",
  },
];

const PrivacyPolicy = () => {
  useEffect(() => {
    document.title = "Privacy Policy | SkillSwap";
  }, []);

  return (
    <section className="container-x py-12">
      <div className="mx-auto max-w-3xl">
        <h1 className="text-4xl font-extrabold" data-aos="fade-up">Privacy Policy</h1>
        <p className="mt-3 text-stone-500" data-aos="fade-up">Last updated: November 2026</p>
        <div className="mt-10 space-y-6">
          {sections.map((s) => (
            <div key={s.title} className="card p-6" data-aos="fade-up">
              <h2 className="text-xl font-bold">{s.title}</h2>
              <p className="mt-2 leading-relaxed text-stone-600">{s.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PrivacyPolicy;
