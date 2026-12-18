"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { getSafeRedirect } from "@/lib/auth/getSafeRedirect.js";
import EyeIcon from "@/components/auth/EyeIcon";
import Toast from "@/components/ui/Toast";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState(null);

  function showToast(message, type = "error") {
    setToast({ message, type });
  }

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);

    if (params.get("confirmed") === "true") {
      setToast({
        message: "Email confirmed successfully! You can now sign in.",
        type: "success",
      });
    } else if (params.get("error") === "confirmation_failed") {
      setToast({
        message: "Email confirmation failed. Please try again.",
        type: "error",
      });
    }
  }, []);

  async function handleLogin(event) {
    event.preventDefault();

    if (!email.trim()) {
      showToast("Please enter email.", "error");
      return;
    }

    if (!password) {
      showToast("Please enter password.", "error");
      return;
    }

    try {
      setLoading(true);

      const supabase = createClient();

      const { error } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });

      if (error) {
        if (error.code === "invalid_credentials") {
          throw new Error("Incorrect email or password.");
        }

        throw new Error("Unable to sign in. Please try again.");
      }

      const params = new URLSearchParams(window.location.search);

      const next = params.get("next") || "/dashboard";

      const safeNext = getSafeRedirect(next);

      router.replace(safeNext);
      router.refresh();
    } catch (err) {
      showToast(
        err.message || "Something went wrong. Please try again.",
        "error",
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <main className="flex min-h-screen items-center justify-center bg-background px-4 py-12">
        <div className="w-full max-w-md rounded-2xl border border-border bg-card p-8 shadow-xl">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-2xl font-semibold text-foreground">
              Welcome back
            </h1>

            <p className="mt-2 text-sm text-muted">
              Sign in to continue your journey.
            </p>
          </div>

          {/* Login Form */}
          <form onSubmit={handleLogin} noValidate className="space-y-5">
            {/* Email */}
            <div>
              <label
                htmlFor="email"
                className="mb-2 block text-sm font-medium text-foreground"
              >
                Email address
              </label>

              <input
                id="email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                autoComplete="email"
                className="w-full rounded-lg border border-border bg-background px-4 py-3 text-sm text-foreground outline-none transition-colors focus:border-accent"
              />
            </div>

            {/* Password */}
            <div>
              <div className="mb-2 flex items-center justify-between">
                <label
                  htmlFor="password"
                  className="text-sm font-medium text-foreground"
                >
                  Password
                </label>
              </div>

              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  autoComplete="current-password"
                  className="w-full rounded-lg border border-border bg-background px-4 py-3 pr-20 text-sm text-foreground outline-none transition-colors focus:border-accent"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-muted transition-colors hover:text-foreground"
                >
                  <EyeIcon visible={showPassword} />
                </button>
              </div>
            </div>

            {/* Submit */}
            <button
              type="submit"
              aria-busy={loading}
              disabled={loading}
              className="w-full cursor-pointer rounded-lg bg-accent px-4 py-3 text-sm font-medium text-white transition-colors hover:bg-accent-hover disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? "Signing in..." : "Sign in"}
            </button>
          </form>

          {/* Signup Link */}
          <p className="mt-6 text-sm text-muted">
            Don't have an account?{" "}
            <Link
              href="/signup"
              className="font-medium text-accent hover:underline"
            >
              Create an account
            </Link>
          </p>
        </div>
      </main>

      {/* Toast Notifications */}
      <Toast toast={toast} onClose={() => setToast(null)} />
    </>
  );
}
