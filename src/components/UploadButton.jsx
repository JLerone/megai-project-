
"use client";

import Image from "next/image";
import { useRef, useState } from "react";

export default function UploadButton() {
  const fileInputRef = useRef(null);
  const [selectedFile, setSelectedFile] = useState(null);

  function handleFileChange(event) {
    const file = event.target.files?.[0];

    if (file) {
      setSelectedFile(file);
    }
  }

  return (
    <div className="relative">
      {/* Upload Files Button */}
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
        {/* Blurred gradient outline */}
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

        {/* Button surface */}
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

      {/* Button label */}
      <p className="mt-3 text-center text-sm font-medium text-gray-700">
        Upload Files
      </p>

      {/* Hidden file input */}
      <input
        ref={fileInputRef}
        type="file"
        accept=".pdf,.doc,.docx,.txt"
        onChange={handleFileChange}
        className="hidden"
      />

      {/* Selected file */}
      {selectedFile && (
        <div className="absolute left-0 top-40 z-30 w-64 rounded-xl border border-gray-200 bg-white p-4 shadow-lg">
          <p className="mb-1 text-sm font-semibold text-gray-900">
            Selected File
          </p>
          <p className="break-all text-sm text-gray-600">
            {selectedFile.name}
          </p>
          <p className="mt-2 text-xs text-blue-600">
            Ready for upload
          </p>
        </div>
      )}
    </div>
  );
}
