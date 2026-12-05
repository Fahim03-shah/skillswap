const SectionHeader = ({ eyebrow, title, subtitle, center = false }) => (
  <div data-aos="fade-up" className={`mb-10 ${center ? "flex flex-col items-center text-center" : ""}`}>
    {eyebrow && (
      <span className="text-xs font-bold uppercase tracking-[0.2em] text-brand-600">{eyebrow}</span>
    )}
    <h2 className="section-title mt-2">{title}</h2>
    {subtitle && <p className="section-sub">{subtitle}</p>}
  </div>
);

export default SectionHeader;
