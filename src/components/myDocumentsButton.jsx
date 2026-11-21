
"use client";

import Image from "next/image";
import { useState } from "react";

export default function MyDocumentsButton() {
  const [showDocuments, setShowDocuments] = useState(false);

  return (
    <div className="relative">
      {/* My Documents Button */}
      <button
        type="button"
        onClick={() => setShowDocuments(!showDocuments)}
        aria-label="My Documents"
        aria-expanded={showDocuments}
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
            src="/mydocs.png"
            alt="My Documents"
            width={64}
            height={64}
            className="object-contain"
          />
        </span>
      </button>

      {/* Label */}
      <p className="mt-3 text-center text-sm font-medium text-gray-700">
        My Documents
      </p>

      {/* Documents panel */}
      {showDocuments && (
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
              My Documents
            </h2>

            <button
              type="button"
              onClick={() => setShowDocuments(false)}
              aria-label="Close documents"
              className="text-xl text-gray-400 hover:text-gray-700"
            >
              ×
            </button>
          </div>

          <div className="text-center">
            <p className="text-sm text-gray-500">
              Your uploaded legal documents will appear here.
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
