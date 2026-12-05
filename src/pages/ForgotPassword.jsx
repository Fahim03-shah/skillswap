import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import toast from "react-hot-toast";
import useAuth from "../hooks/useAuth";
import AuthCard from "../components/auth/AuthCard";
import firebaseError from "../utils/firebaseError";

const ForgotPassword = () => {
  const { resetPassword } = useAuth();
  const location = useLocation();
  // Email typed on the login page is passed through router state
  const [email, setEmail] = useState(location.state?.email || "");
  const [sending, setSending] = useState(false);

  useEffect(() => {
    document.title = "Reset Password | SkillSwap";
  }, []);

  const handleReset = async (e) => {
    e.preventDefault();
    setSending(true);
    try {
      await resetPassword(email);
      toast.success("Reset link sent! Opening Gmail…");
      setTimeout(() => {
        window.location.href = "https://mail.google.com/";
      }, 1200);
    } catch (err) {
      toast.error(firebaseError(err));
      setSending(false);
    }
  };

  return (
    <AuthCard title="Reset password" subtitle="Enter your email and we'll send you a reset link.">
      <form onSubmit={handleReset} className="space-y-5">
        <div>
          <label htmlFor="email" className="label">Email</label>
          <input
            id="email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="input"
          />
        </div>
        <button type="submit" disabled={sending} className="btn-primary w-full py-3">
          {sending ? "Sending…" : "Reset Password"}
        </button>
      </form>
      <p className="mt-6 text-center text-sm text-stone-500">
        Remembered it?{" "}
        <Link to="/login" className="font-semibold text-brand-600 hover:underline">
          Back to login
        </Link>
      </p>
    </AuthCard>
  );
};

export default ForgotPassword;
