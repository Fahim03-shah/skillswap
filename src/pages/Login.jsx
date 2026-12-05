import { useEffect, useState } from "react";
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import useAuth from "../hooks/useAuth";
import AuthCard, { Divider } from "../components/auth/AuthCard";
import PasswordInput from "../components/auth/PasswordInput";
import GoogleButton from "../components/auth/GoogleButton";
import firebaseError from "../utils/firebaseError";

const Login = () => {
  const { user, signIn, googleSignIn, setLoading } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from || "/";

  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    document.title = "Login | SkillSwap";
  }, []);

  // Already logged in (e.g. reload on /login) → go to the desired page
  if (user && !submitting) return <Navigate to={from} replace />;

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    const password = e.target.password.value;
    setSubmitting(true);
    try {
      await signIn(email, password);
      toast.success("Welcome back!");
      navigate(from, { replace: true });
    } catch (err) {
      const msg = firebaseError(err);
      setError(msg);
      toast.error(msg);
      setLoading(false);
    } finally {
      setSubmitting(false);
    }
  };

  const handleGoogle = async () => {
    setError("");
    setSubmitting(true);
    try {
      await googleSignIn();
      toast.success("Logged in with Google");
      navigate(from, { replace: true });
    } catch (err) {
      const msg = firebaseError(err);
      setError(msg);
      toast.error(msg);
      setLoading(false);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthCard title="Login" subtitle="Welcome back! Log in to book your next session.">
      <form onSubmit={handleLogin} className="space-y-5">
        <div>
          <label htmlFor="email" className="label">Email</label>
          <input
            id="email"
            name="email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="input"
          />
        </div>
        <div>
          <div className="mb-1.5 flex items-center justify-between">
            <label htmlFor="password" className="text-sm font-medium text-stone-700">Password</label>
            <Link
              to="/forgot-password"
              state={{ email }}
              className="text-sm font-medium text-brand-600 hover:underline"
            >
              Forget Password?
            </Link>
          </div>
          <PasswordInput required />
        </div>

        {error && <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600">{error}</p>}

        <button type="submit" disabled={submitting} className="btn-primary w-full py-3">
          {submitting ? "Logging in…" : "Login"}
        </button>
      </form>

      <Divider />
      <GoogleButton onClick={handleGoogle} disabled={submitting} />

      <p className="mt-6 text-center text-sm text-stone-500">
        Don&apos;t have an account?{" "}
        <Link to="/signup" state={location.state} className="font-semibold text-brand-600 hover:underline">
          Signup
        </Link>
      </p>
    </AuthCard>
  );
};

export default Login;
