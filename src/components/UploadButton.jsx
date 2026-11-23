"use client";

import Image from "next/image";
import { useRef } from "react";

export default function UploadButton({ onFilesSelected }) {
  const fileInputRef = useRef(null);

  function handleFileChange(event) {
    const files = Array.from(event.target.files || []);

    if (files.length > 0) {
      onFilesSelected(files);
    }

    // Allows selecting the same file again
    event.target.value = "";
  }

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => fileInputRef.current?.click()}
        aria-label="Upload Files"
        className="
          group relative flex h-28 w-28
          items-center justify-center
          rounded-xl border border-gray-300
          bg-white shadow-md
          transition-all duration-300 ease-out
          hover:scale-105 hover:shadow-xl
        "
      >
        {/* Black blurred gradient */}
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

        {/* Button image */}
        <span
          className="
            relative flex h-full w-full
            items-center justify-center
            rounded-xl bg-white
          "
        >
          <Image
            src="/uplfiled.jpg"
            alt="Upload Files"
            width={64}
            height={64}
            className="object-contain"
          />
        </span>
      </button>

      <p className="mt-3 text-center text-sm font-medium text-gray-700">
        Upload Files
      </p>

      <input
        ref={fileInputRef}
        type="file"
        multiple
        accept=".pdf,.doc,.docx,.txt"
        onChange={handleFileChange}
        className="hidden"
        aria-label="Select documents"
      />
    </div>
  );
}
