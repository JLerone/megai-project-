"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { authClient } from "../lib/auth-client";

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export default function AuthModal({ onClose }) {
  const router = useRouter();
  const [mode, setMode] = useState("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [needsVerification, setNeedsVerification] =
    useState(false);

  useEffect(() => {
    function handleEscape(event) {
      if (event.key === "Escape") onClose();
    }

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, [onClose]);

  function changeMode(nextMode) {
    setMode(nextMode);
    setPassword("");
    setError("");
    setMessage("");
    setNeedsVerification(false);
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (loading) return;

    const cleanEmail = email.trim().toLowerCase();

    setError("");
    setMessage("");

    if (!emailRegex.test(cleanEmail)) {
      setError("Enter a valid email address.");
      return;
    }

    if (mode === "register" && !name.trim()) {
      setError("Please enter your full name.");
      return;
    }

    if (password.length < 8) {
      setError("Password must be at least 8 characters.");
      return;
    }

    setLoading(true);

    try {
      if (mode === "register") {
        const result = await authClient.signUp.email({
          name: name.trim(),
          email: cleanEmail,
          password,
          callbackURL: "/",
        });

        if (result.error) {
          setError(
            result.error.message || "Registration failed."
          );
          return;
        }

        setNeedsVerification(true);
        setPassword("");
        setMessage(
          "If this address is eligible for registration, " +
          "a verification email will be sent. " +
          "Check your inbox and spam folder."
        );
      } else {
        const result = await authClient.signIn.email({
          email: cleanEmail,
          password,
        });

        if (result.error) {
          if (
            result.error.status === 403 ||
            result.error.code === "EMAIL_NOT_VERIFIED"
          ) {
            setNeedsVerification(true);
            setError(
              "Please verify your email before signing in."
            );
          } else {
            setError(
              result.error.message ||
              "Invalid email or password."
            );
          }

          return;
        }

        onClose();
        router.push("/dashboard");
        router.refresh();
      }
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  async function resendVerification() {
    const cleanEmail = email.trim().toLowerCase();

    if (!emailRegex.test(cleanEmail)) {
      setError("Enter a valid email address.");
      return;
    }

    if (loading) return;

    setLoading(true);
    setError("");
    setMessage("");

    try {
      const result =
        await authClient.sendVerificationEmail({
          email: cleanEmail,
          callbackURL: "/",
        });

      if (result.error) {
        setError(
          result.error.message ||
          "Could not request verification."
        );
        return;
      }

      setMessage(
        "If your account needs verification, " +
        "a new email will be sent. Check your inbox."
      );
    } catch {
      setError("Could not request verification.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="auth-title"
        className="relative max-h-[90vh] w-full max-w-md overflow-y-auto rounded-2xl bg-white p-8 shadow-2xl"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute right-5 top-4 text-2xl text-gray-400 hover:text-gray-700"
        >
          ×
        </button>

        <div className="mb-7 text-center">
          <h2
            id="auth-title"
            className="text-3xl font-bold text-gray-900"
          >
            {mode === "login"
              ? "Welcome Back"
              : "Join MegAI"}
          </h2>

          <p className="mt-2 text-sm text-gray-500">
            {mode === "login"
              ? "Sign in to your MegAI account"
              : "Create your MegAI account"}
          </p>
        </div>

        <div className="mb-6 flex rounded-lg bg-gray-100 p-1">
          <button
            type="button"
            onClick={() => changeMode("login")}
            className={`w-1/2 rounded-md py-2 font-medium ${
              mode === "login"
                ? "bg-white text-blue-600 shadow-sm"
                : "text-gray-500"
            }`}
          >
            Sign In
          </button>

          <button
            type="button"
            onClick={() => changeMode("register")}
            className={`w-1/2 rounded-md py-2 font-medium ${
              mode === "register"
                ? "bg-white text-blue-600 shadow-sm"
                : "text-gray-500"
            }`}
          >
            Sign Up
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {mode === "register" && (
            <div>
              <label
                htmlFor="auth-name"
                className="mb-1 block text-sm font-medium text-gray-700"
              >
                Full Name
              </label>

              <input
                id="auth-name"
                type="text"
                required
                maxLength={100}
                autoComplete="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your full name"
                className="w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-900 outline-none focus:border-blue-500"
              />
            </div>
          )}

          <div>
            <label
              htmlFor="auth-email"
              className="mb-1 block text-sm font-medium text-gray-700"
            >
              Email Address
            </label>

            <input
              id="auth-email"
              type="email"
              required
              maxLength={254}
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-900 outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label
              htmlFor="auth-password"
              className="mb-1 block text-sm font-medium text-gray-700"
            >
              Password
            </label>

            <input
              id="auth-password"
              type="password"
              required
              minLength={8}
              maxLength={128}
              autoComplete={
                mode === "login"
                  ? "current-password"
                  : "new-password"
              }
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="At least 8 characters"
              className="w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-900 outline-none focus:border-blue-500"
            />
          </div>

          {error && (
            <p
              role="alert"
              className="rounded-lg bg-red-50 p-3 text-sm text-red-600"
            >
              {error}
            </p>
          )}

          {message && (
            <p
              role="status"
              className="rounded-lg bg-blue-50 p-3 text-sm text-blue-700"
            >
              {message}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg bg-blue-600 py-3 font-semibold text-white hover:bg-blue-700 disabled:opacity-50"
          >
            {loading
              ? "Please wait..."
              : mode === "login"
                ? "Sign In"
                : "Create Account"}
          </button>
        </form>

        {needsVerification && (
          <div className="mt-5 text-center">
            <p className="mb-2 text-sm text-gray-500">
              Didn't receive the verification email?
            </p>

            <button
              type="button"
              disabled={loading}
              onClick={resendVerification}
              className="font-semibold text-blue-600 hover:underline disabled:opacity-50"
            >
              Resend Verification Email
            </button>
          </div>
        )}

        <p className="mt-6 text-center text-sm text-gray-500">
          {mode === "login"
            ? "Don't have an account? "
            : "Already have an account? "}

          <button
            type="button"
            onClick={() =>
              changeMode(
                mode === "login" ? "register" : "login"
              )
            }
            className="font-semibold text-blue-600 hover:underline"
          >
            {mode === "login" ? "Sign Up" : "Sign In"}
          </button>
        </p>
      </div>
    </div>
  );
}
