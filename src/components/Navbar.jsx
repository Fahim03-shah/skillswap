import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { HiOutlineMenuAlt3, HiX } from "react-icons/hi";
import useAuth from "../hooks/useAuth";
import Logo from "./Logo";
import Avatar from "./Avatar";

const Navbar = () => {
  const { user, logOut } = useAuth();
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await logOut();
      toast.success("Logged out successfully");
      setOpen(false);
      navigate("/");
    } catch (err) {
      toast.error(err.message);
    }
  };

  const links = (
    <>
      <NavLink to="/" end className="nav-link" onClick={() => setOpen(false)}>
        Home
      </NavLink>
      <NavLink to="/profile" className="nav-link" onClick={() => setOpen(false)}>
        My Profile
      </NavLink>
    </>
  );

  return (
    <header className="sticky top-0 z-50 border-b border-stone-200/70 bg-white/80 backdrop-blur-md">
      <nav className="container-x flex h-16 items-center justify-between">
        <Logo />

        <div className="hidden items-center gap-1 md:flex">{links}</div>

        <div className="hidden items-center gap-3 md:flex">
          {user ? (
            <>
              <div className="group relative">
                <Avatar user={user} className="h-10 w-10 ring-2 ring-brand-200" />
                {/* displayName on hover */}
                <span className="pointer-events-none absolute right-0 top-12 whitespace-nowrap rounded-lg bg-ink px-3 py-1.5 text-xs font-medium text-white opacity-0 shadow-lg transition group-hover:opacity-100">
                  {user.displayName || "Anonymous user"}
                </span>
              </div>
              <button onClick={handleLogout} className="btn-dark">
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn-outline">
                Login
              </Link>
              <Link to="/signup" className="btn-primary">
                Signup
              </Link>
            </>
          )}
        </div>

        <button
          className="rounded-full p-2 text-2xl md:hidden"
          onClick={() => setOpen((o) => !o)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          {open ? <HiX /> : <HiOutlineMenuAlt3 />}
        </button>
      </nav>

      {open && (
        <div className="animate__animated animate__fadeInDown animate__faster border-t border-stone-200 bg-white md:hidden">
          <div className="container-x flex flex-col gap-1 py-4">
            {links}
            <div className="mt-3 border-t border-stone-100 pt-4">
              {user ? (
                <div className="flex items-center justify-between gap-3">
                  <div className="flex min-w-0 items-center gap-3">
                    <Avatar user={user} className="h-10 w-10" />
                    <span className="truncate text-sm font-semibold">{user.displayName}</span>
                  </div>
                  <button onClick={handleLogout} className="btn-dark">
                    Logout
                  </button>
                </div>
              ) : (
                <div className="flex gap-3">
                  <Link to="/login" className="btn-outline flex-1" onClick={() => setOpen(false)}>
                    Login
                  </Link>
                  <Link to="/signup" className="btn-primary flex-1" onClick={() => setOpen(false)}>
                    Signup
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
