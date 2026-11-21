
"use client";

import Image from "next/image";
import { useState } from "react";

export default function LegalResearchButton() {
  const [showResearch, setShowResearch] = useState(false);

  return (
    <div className="relative">
      {/* Legal Research Button */}
      <button
        type="button"
        onClick={() => setShowResearch(!showResearch)}
        aria-label="Legal Research"
        aria-expanded={showResearch}
        className="
          group relative flex h-28 w-28
          items-center justify-center
          rounded-xl border border-gray-300
          bg-white shadow-md
          transition-all duration-300 ease-out
          hover:scale-105 hover:shadow-xl
        "
      >
        {/* Blurred black gradient */}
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

        {/* Square surface */}
        <span
          className="
            relative flex h-full w-full
            items-center justify-center
            rounded-xl bg-white
          "
        >
          <Image
            src="/research.jpg"
            alt="Legal Research"
            width={64}
            height={64}
            className="object-contain"
          />
        </span>
      </button>

      {/* Button label */}
      <p className="mt-3 text-center text-sm font-medium text-gray-700">
        Legal Research
      </p>

      {/* Research panel */}
      {showResearch && (
        <div
          className="
            absolute left-0 top-40 z-50
            w-72 rounded-2xl
            border border-gray-200
            bg-white p-6 shadow-2xl
          "
        >
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-xl font-bold text-gray-900">
              Legal Research
            </h2>

            <button
              type="button"
              onClick={() => setShowResearch(false)}
              aria-label="Close research"
              className="text-xl text-gray-400 hover:text-gray-700"
            >
              ×
            </button>
          </div>

          <div className="text-center">
            <p className="text-sm text-gray-500">
              Explore Hong Kong legislation, court judgments,
              and AI-powered legal research tools.
            </p>

            <p className="mt-3 text-xs font-medium text-blue-600">
              Coming Soon
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
