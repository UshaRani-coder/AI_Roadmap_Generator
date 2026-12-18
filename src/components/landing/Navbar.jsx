"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { PiSignOutBold } from "react-icons/pi";
import Image from "next/image";

export default function Navbar() {
  const router = useRouter();
  const supabase = useMemo(() => createClient(), []);

  const [user, setUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [loggingOut, setLoggingOut] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const menuRef = useRef(null);

  // Check and listen to authentication state
  useEffect(() => {
    let mounted = true;

    async function checkUser() {
      const {
        data: { user },
        error,
      } = await supabase.auth.getUser();

      if (mounted) {
        setUser(error ? null : user);
        setAuthLoading(false);
      }
    }

    checkUser();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event, session) => {
      if (!mounted) return;

      setUser(session?.user ?? null);
      setAuthLoading(false);
      setMenuOpen(false);
    });

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, [supabase]);

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setMenuOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // Logout
  async function handleLogout() {
    if (loggingOut) return;

    setLoggingOut(true);

    try {
      const { error } = await supabase.auth.signOut();

      if (error) {
        console.error("Logout failed:", error.message);
        return;
      }

      setUser(null);
      setMenuOpen(false);

      router.replace("/");
      router.refresh();
    } catch (error) {
      console.error("Logout failed:", error);
    } finally {
      setLoggingOut(false);
    }
  }

  return (
    <nav className="navbar fixed top-0 right-0 left-0 z-50 border-b border-border bg-background/80 backdrop-blur-xl">
      <div className="flex h-16 items-center justify-between px-5 sm:px-6">
        {/* Logo */}
        <Link
          href="/"
          className="group flex shrink-0 items-center gap-1.5 text-lg font-semibold tracking-tight"
        >
          <Image
            src="/roadmap-logo.png"
            alt="RoadmapAI"
            width={28}
            height={28}
            className="object-contain"
            priority
          />

          <span className="transition-opacity duration-300 group-hover:opacity-80">
            RoadmapAI
          </span>
        </Link>

        {/* Navigation */}
        <div className="flex items-center gap-4 sm:gap-6">
          {/* Dashboard Button - Authenticated Users */}
          {!authLoading && user && (
            <Link
              href="/dashboard"
              className="hidden md:inline-flex items-center gap-2 rounded-lg border border-accent/20 bg-accent/10 px-4 py-2 text-sm font-medium text-accent transition-all duration-200 hover:border-accent/40 hover:bg-accent/15"
            >
              Dashboard
            </Link>
          )}

          {/* Profile and Account Dropdown */}
          {!authLoading && (
            <div className="relative" ref={menuRef}>
              {/* Profile Button */}
              <button
                type="button"
                onClick={() => setMenuOpen((prev) => !prev)}
                aria-label="Open account menu"
                aria-expanded={menuOpen}
                className={`flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border transition-all duration-200 ${
                  menuOpen
                    ? "border-accent bg-accent/10 text-accent"
                    : "border-border bg-card text-muted hover:border-accent/50 hover:bg-accent/5 hover:text-foreground"
                }`}
              >
                {user ? (
                  <span className="text-sm font-semibold text-foreground">
                    {(user.user_metadata?.full_name || user.email || "U")
                      .charAt(0)
                      .toUpperCase()}
                  </span>
                ) : (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <circle cx="12" cy="8" r="4" />
                    <path d="M5 21v-2a7 7 0 0 1 14 0v2" />
                  </svg>
                )}
              </button>

              {/* Account Dropdown */}
              {menuOpen && (
                <div className="absolute right-0 top-12 z-50 w-64 overflow-hidden rounded-2xl border border-border bg-card shadow-2xl shadow-black/20 animate-in fade-in slide-in-from-top-2 duration-200">
                  {user ? (
                    <>
                      {/* Profile Information */}
                      <div className="border-b border-border bg-background/50 px-4 py-4">
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-accent/20 bg-accent/10 text-base font-semibold text-accent">
                            {(
                              user.user_metadata?.full_name ||
                              user.email ||
                              "U"
                            )
                              .charAt(0)
                              .toUpperCase()}
                          </div>

                          <div className="min-w-0 flex-1 mt-2">
                            <p className="truncate text-sm font-semibold text-foreground">
                              {user.user_metadata?.full_name || "Your account"}
                            </p>

                            <p className="mt-0.5 truncate text-xs text-muted">
                              {user.email}
                            </p>
                          </div>
                        </div>
                      </div>

                      {/* Menu Actions */}
                      <div className="space-y-1 px-4 py-2">
                        {/* {!isShared && ( */}
                        <Link
                          href="/dashboard"
                          onClick={() => setMenuOpen(false)}
                          className="group flex items-center md:hidden gap-3 rounded-xl px-3 py-3 text-sm font-medium text-muted transition-all duration-200 hover:bg-background hover:text-foreground md:hidden"
                        >
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="17"
                            height="17"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.7"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <rect x="3" y="3" width="7" height="9" rx="1" />
                            <rect x="14" y="3" width="7" height="5" rx="1" />
                            <rect x="14" y="12" width="7" height="9" rx="1" />
                            <rect x="3" y="16" width="7" height="5" rx="1" />
                          </svg>
                          <span className="flex-1">Dashboard</span>
                          <span className="text-muted/50 transition-transform group-hover:translate-x-0.5 group-hover:text-foreground">
                            →
                          </span>
                        </Link>
                        {/* )} */}

                        <button
                          type="button"
                          onClick={handleLogout}
                          disabled={loggingOut}
                          className="group cursor-pointer flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-sm font-medium text-red-400 transition-all duration-200 hover:bg-red-500/10 hover:text-red-500 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                          <PiSignOutBold className="h-[17px] w-[17px]" />

                          <span className="flex-1">
                            {loggingOut ? "Signing out..." : "Sign out"}
                          </span>
                        </button>
                      </div>
                    </>
                  ) : (
                    <>
                      {/* Guest Actions */}
                      <div className="space-y-2.5 p-2">
                        <Link
                          href={`/login?next=${encodeURIComponent(
                            new URLSearchParams(
                              typeof window !== "undefined"
                                ? window.location.search
                                : "",
                            ).get("next") || "/dashboard",
                          )}`}
                          onClick={() => setMenuOpen(false)}
                          className="flex w-full items-center justify-center rounded-lg px-3 py-2.5 text-sm font-medium text-muted transition-colors hover:bg-background hover:text-foreground"
                        >
                          Sign in
                        </Link>

                        <Link
                          href="/signup"
                          onClick={() => setMenuOpen(false)}
                          className="flex w-full items-center justify-center rounded-lg bg-accent px-3 py-2.5 text-sm font-medium text-white transition-colors hover:bg-accent-hover"
                        >
                          Create account
                        </Link>
                      </div>
                    </>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
