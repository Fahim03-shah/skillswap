const AuthCard = ({ title, subtitle, children }) => (
  <section className="container-x flex justify-center py-12 sm:py-16">
    <div className="card animate__animated animate__fadeInUp w-full max-w-md p-6 sm:p-10">
      <h1 className="text-center text-3xl font-extrabold">{title}</h1>
      {subtitle && <p className="mt-2 text-center text-sm text-stone-500">{subtitle}</p>}
      <div className="mt-8">{children}</div>
    </div>
  </section>
);

export const Divider = () => (
  <div className="my-6 flex items-center gap-3 text-xs uppercase tracking-wider text-stone-400">
    <span className="h-px flex-1 bg-stone-200" /> or <span className="h-px flex-1 bg-stone-200" />
  </div>
);

export default AuthCard;
