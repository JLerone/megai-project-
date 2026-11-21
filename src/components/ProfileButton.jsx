
"use client";

import Image from "next/image";
import Link from "next/link";

export default function ProfileButton() {
  return (
    <div className="relative">
      <Link
        href="/profile"
        aria-label="Open My Profile"
        className="
          group relative flex h-28 w-28
          items-center justify-center
          rounded-xl bg-white
          border border-gray-300
          shadow-md
          transition-all duration-300 ease-out
          hover:scale-105
          hover:shadow-xl
          focus-visible:outline-2
          focus-visible:outline-offset-4
          focus-visible:outline-blue-600
        "
      >
        {/* Blurred black gradient outline */}
        <span
          className="
            pointer-events-none absolute -inset-1
            rounded-2xl
            bg-gradient-to-br
            from-black via-gray-500 to-black
            opacity-30 blur-md
            transition-all duration-500
            group-hover:-inset-2
            group-hover:opacity-60
            group-hover:blur-lg
          "
        />

        {/* Square button surface */}
        <span
          className="
            relative flex h-full w-full
            items-center justify-center
            rounded-xl bg-white
          "
        >
          <Image
            src="/profile.jpg"
            alt="My Profile"
            width={64}
            height={64}
            className="object-contain"
          />
        </span>

        {/* Label */}
        <span
          className="
            absolute -bottom-8 left-1/2
            -translate-x-1/2
            whitespace-nowrap
            text-sm font-medium text-gray-700
          "
        >
          My Profile
        </span>
      </Link>
    </div>
  );
}
