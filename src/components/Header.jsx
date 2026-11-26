
"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import AuthModal from "./AuthModal";
import { authClient } from "../lib/auth-client";

export default function Header() {
  const [showAuth, setShowAuth] = useState(false);
  const { data: session, isPending } = authClient.useSession();

  async function handleLogout() {
    const { error } = await authClient.signOut();

    if (error) {
      alert(error.message || "Could not sign out.");
      return;
    }

    window.location.href = "/";
  }

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-blue-900 bg-[#102C52] shadow-lg">
        <div className="container mx-auto flex min-h-20 items-center justify-between gap-5 px-4 py-4">

          {/* MegAI logo + Hong Kong image */}
          <Link
            href="/"
            className="flex shrink-0 items-center gap-3"
            aria-label="MegAI Home"
          >
            <Image
              src="/logo.png"
              alt="MegAI Logo"
              width={100}
              height={35}
              className="object-contain"
              priority
            />
          </Link>

          {/* Navigation */}
          <nav className="hidden items-center gap-6 md:flex">
            <Link
              href="/"
              className="font-medium text-white transition-colors hover:text-blue-200"
            >
              Home
            </Link>

            <Link
              href="/about"
              className="font-medium text-white transition-colors hover:text-blue-200"
            >
              Research
            </Link>

            <Link
              href="/"
              className="font-medium text-white transition-colors hover:text-blue-200"
            >
              Upload Files
            </Link>

            <Link
              href="/services"
              className="font-medium text-white transition-colors hover:text-blue-200"
            >
              About us
            </Link>
          </nav>

          {/* Authentication */}
          <div className="flex shrink-0 items-center gap-3">
            {session?.user ? (
              <>
                <Link
                  href="/dashboard"
                  className="rounded-lg px-3 py-2 text-sm font-semibold text-white transition hover:bg-white/10 hover:text-blue-200"
                >
                  {session.user.name}
                </Link>

                <button
                  type="button"
                  onClick={handleLogout}
                  className="rounded-lg border border-white/30 px-5 py-2 font-medium text-white transition hover:bg-white hover:text-[#102C52]"
                >
                  Logout
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={() => setShowAuth(true)}
                className="rounded-lg bg-white px-5 py-2 font-semibold text-[#102C52] shadow-sm transition hover:bg-blue-100"
              >
                {isPending ? "Login" : "Login"}
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Sign In / Sign Up modal */}
      {showAuth && (
        <AuthModal onClose={() => setShowAuth(false)} />
      )}
    </>
  );
}
