import { useEffect, useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import useAuth from "../hooks/useAuth";
import AuthCard, { Divider } from "../components/auth/AuthCard";
import PasswordInput from "../components/auth/PasswordInput";
import GoogleButton from "../components/auth/GoogleButton";
import firebaseError from "../utils/firebaseError";

export const validatePassword = (password) => {
  if (!/[A-Z]/.test(password)) return "Password must have an uppercase letter.";
  if (!/[a-z]/.test(password)) return "Password must have a lowercase letter.";
  if (password.length < 6) return "Password must be at least 6 characters long.";
  return "";
};

const Signup = () => {
  const { user, createUser, updateUserProfile, googleSignIn, setLoading } = useAuth();
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    document.title = "Signup | SkillSwap";
  }, []);

  if (user && !submitting) return <Navigate to="/" replace />;

  const handleSignup = async (e) => {
    e.preventDefault();
    setError("");
    const form = e.target;
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const photo = form.photo.value.trim();
    const password = form.password.value;

    const pwError = validatePassword(password);
    setPasswordError(pwError);
    if (pwError) {
      toast.error(pwError);
      return; // don't register with an invalid password
    }

    setSubmitting(true);
    try {
      await createUser(email, password);
      await updateUserProfile({ displayName: name, photoURL: photo });
      toast.success("Account created successfully!");
      navigate("/", { replace: true });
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
      toast.success("Signed up with Google");
      navigate("/", { replace: true });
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
    <AuthCard title="Create an account" subtitle="Join SkillSwap and start learning from your neighbours.">
      <form onSubmit={handleSignup} className="space-y-5">
        <div>
          <label htmlFor="name" className="label">Name</label>
          <input id="name" name="name" type="text" required placeholder="Your full name" className="input" />
        </div>
        <div>
          <label htmlFor="email" className="label">Email</label>
          <input id="email" name="email" type="email" required placeholder="you@example.com" className="input" />
        </div>
        <div>
          <label htmlFor="photo" className="label">Photo URL</label>
          <input id="photo" name="photo" type="url" placeholder="https://..." className="input" />
        </div>
        <div>
          <label htmlFor="password" className="label">Password</label>
          <PasswordInput required onChange={() => passwordError && setPasswordError("")} />
          {passwordError ? (
            <p className="mt-2 text-sm text-red-600">{passwordError}</p>
          ) : (
            <p className="mt-2 text-xs text-stone-500">
              At least 6 characters with an uppercase and a lowercase letter.
            </p>
          )}
        </div>

        {error && <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600">{error}</p>}

        <button type="submit" disabled={submitting} className="btn-primary w-full py-3">
          {submitting ? "Creating account…" : "Register"}
        </button>
      </form>

      <Divider />
      <GoogleButton onClick={handleGoogle} disabled={submitting} />

      <p className="mt-6 text-center text-sm text-stone-500">
        Already have an account?{" "}
        <Link to="/login" className="font-semibold text-brand-600 hover:underline">
          Login
        </Link>
      </p>
    </AuthCard>
  );
};

export default Signup;
