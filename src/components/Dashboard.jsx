
"use client";

import { useState } from "react";

import ProfileButton from "./ProfileButton";
import UploadButton from "./UploadButton";
import MyDocumentsButton from "./myDocumentsButton";
import LegalResearchButton from "./LegalResearchButton";
import AIChat from "./AIChat";
import UploadQueue from "./UploadQueue";

export default function Dashboard() {
  const [pendingFiles, setPendingFiles] = useState([]);
  const [uploadError, setUploadError] = useState("");

  // Add selected files to the upload queue
  function handleFilesSelected(selectedFiles) {
    const allowedExtensions = [
      ".pdf",
      ".doc",
      ".docx",
      ".txt",
    ];

    const maxSize = 10 * 1024 * 1024;
    const errors = [];

    const next = [...pendingFiles];

    for (const file of selectedFiles) {
      const extension = file.name
        .slice(file.name.lastIndexOf("."))
        .toLowerCase();

      if (!allowedExtensions.includes(extension)) {
        errors.push(`${file.name}: unsupported file type`);
        continue;
      }

      if (file.size > maxSize) {
        errors.push(`${file.name}: exceeds 10 MB`);
        continue;
      }

      if (next.length >= 10) {
        errors.push("Maximum 10 files allowed");
        break;
      }

      const id = [
        file.name,
        file.size,
        file.lastModified,
      ].join("-");

      if (next.some((item) => item.id === id)) {
        continue;
      }

      next.push({
        id,
        file,
      });
    }

    setPendingFiles(next);
    setUploadError(errors.join(". "));
  }

  // Remove one selected file
  function removePendingFile(id) {
    setPendingFiles((current) =>
      current.filter((item) => item.id !== id)
    );
  }

  // Clear all selected files
  function clearPendingFiles() {
    setPendingFiles([]);
    setUploadError("");
  }

  return (
    <main className="min-h-screen bg-gray-50 p-10">

      {/* MegAI Dashboard Menu and AI Chat */}
      <div className="mx-auto mt-12 grid w-full max-w-[1400px] grid-cols-1 items-start gap-10 px-5 lg:grid-cols-[320px_minmax(0,1fr)] xl:gap-16">

        {/* Left Column */}
        <div className="min-w-0 space-y-12">

          {/* Dashboard Menu */}
          <div className="grid grid-cols-2 justify-items-center gap-x-6 gap-y-10 pt-5">

            <ProfileButton />

            <UploadButton
              onFilesSelected={handleFilesSelected}
            />

            <MyDocumentsButton />

            <LegalResearchButton />

          </div>

          {/* Files Ready to Upload */}
          <UploadQueue
            files={pendingFiles}
            onRemove={removePendingFile}
            onClear={clearPendingFiles}
            error={uploadError}
          />

        </div>

        {/* Right Column: MegAI AI Chat */}
        <div className="min-w-0">
          <AIChat />
        </div>

      </div>
    </main>
  );
}
