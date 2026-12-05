import { Link } from "react-router-dom";

const NotFound = () => (
  <section className="flex min-h-[70vh] flex-col items-center justify-center px-4 text-center">
    <p className="animate__animated animate__bounceIn font-display text-8xl font-extrabold text-brand-500">404</p>
    <h1 className="mt-4 text-3xl font-extrabold">Page not found</h1>
    <p className="mt-2 max-w-md text-stone-500">
      The page you're looking for doesn't exist or has been moved.
    </p>
    <Link to="/" className="btn-primary mt-8">
      Back to home
    </Link>
  </section>
);

export default NotFound;
