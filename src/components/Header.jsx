
"use client";

import { useState } from "react";
import Link from "next/link";
import AuthModal from "./AuthModal";
import { authClient } from "../lib/auth-client";

export default function Header() {
  const [showAuth, setShowAuth] = useState(false);

  const { data: session, isPending } = authClient.useSession();

  async function handleLogout() {
    const { error } = await authClient.signOut();

    if (error) {
      alert(error.message || "Could not sign out.");
    }
  }

  return (
    <>
      <header className="bg-white shadow-md sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">

          {/* Логотип */}
          <Link href="/" className="flex items-center gap-2">
            <img
              src="/logo.jpg"
              alt="MegAI Logo"
              width={100}
              height={25}
              className="object-contain"
            />
          </Link>

          {/* Навигация */}
          <nav className="hidden md:flex gap-6">
            <Link
              href="/"
              className="text-gray-600 hover:text-blue-600 font-medium transition-colors"
            >
              Home
            </Link>

            <Link
              href="/about"
              className="text-gray-600 hover:text-blue-600 font-medium transition-colors"
            >
              Prices
            </Link>

            <Link
              href="/"
              className="text-gray-600 hover:text-blue-600 font-medium transition-colors"
            >
              Devlog
            </Link>

            <Link
              href="/services"
              className="text-gray-600 hover:text-blue-600 font-medium transition-colors"
            >
              About us
            </Link>
          </nav>

          {/* Авторизация */}
          <div className="flex items-center gap-4">
            {!isPending && session?.user ? (
              <>
            <Link
             href="/dashboard"
            className="hidden sm:inline cursor-pointer rounded-lg px-3 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-blue-50 hover:text-blue-600"
>
            {session.user.name}
            </Link>

                <button
                  type="button"
                  onClick={handleLogout}
                  className="bg-gray-800 text-white px-5 py-2 rounded-lg hover:bg-gray-900 transition-colors font-medium"
                >
                  Logout
                </button>
              </>
            ) : (
          <button
            type="button"
            onClick={() => setShowAuth(true)}
            className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 transition-colors font-medium"
          >
            Login
          </button>
            )}
          </div>

        </div>
      </header>

      {/* Окно входа и регистрации */}
      {showAuth && (
        <AuthModal onClose={() => setShowAuth(false)} />
      )}
    </>
  );
}
