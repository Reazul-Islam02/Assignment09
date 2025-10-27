import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { sendPasswordResetEmail } from "firebase/auth";
import { auth } from "../Firebase.config";
import { toast } from "react-toastify";
import useDynamicTitle from "../hooks/useDynamicTitle";

const ForgotPassword = () => {
  useDynamicTitle("Reset Password");
  const { state } = useLocation();
  const [email, setEmail] = useState(state?.email || "");
  const [loading, setLoading] = useState(false);

  const handleReset = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await sendPasswordResetEmail(auth, email);
      toast.success("Reset email sent! Check your inbox.");

      // Wait for toast to show before redirect
      setTimeout(() => {
        window.location.href = "https://mail.google.com";
      }, 2000);
    } catch (error) {
      let message = "Password reset failed";
      if (error.code === "auth/user-not-found") {
        message = "No account found with this email";
      } else if (error.code === "auth/invalid-email") {
        message = "Invalid email address";
      } else if (error.code === "auth/too-many-requests") {
        message = "Too many attempts. Please try again later.";
      }
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center">
      <div className="card w-full max-w-md shadow-2xl bg-base-100">
        <div className="card-body">
          <h2 className="text-3xl font-bold text-center mb-6">Reset Password</h2>

          <p className="text-center text-gray-600 mb-6">
            Enter your email address and we'll send you a link to reset your password.
          </p>

          <form onSubmit={handleReset} className="form-control">
            <div className="form-control">
              <label className="label">
                <span className="label-text">Email</span>
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                className="input input-bordered"
                required
                disabled={loading}
              />
            </div>

            <button
              type="submit"
              className={`btn btn-primary w-full mt-6 ${loading ? "loading" : ""}`}
              disabled={loading}
            >
              {loading ? "Sending..." : "Send Reset Link"}
            </button>

            <div className="text-center mt-6">
              <Link to="/login" className="link link-hover text-gray-600">
                ← Back to Login
              </Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;