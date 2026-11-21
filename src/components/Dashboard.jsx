"use client";
import ProfileButton from "./ProfileButton";
import UploadButton from "./UploadButton";
import MyDocumentsButton from "./myDocumentsButton";
import LegalResearchButton from "./LegalResearchButton";
import AIChat from "./AIChat";


export default function Dashboard() {
  return (
    <main className="min-h-screen bg-gray-50 p-10">

{/* MegAI Dashboard Menu and AI Chat */}
<div className="mx-auto mt-12 grid w-full max-w-[1400px] grid-cols-1 items-start gap-10 px-5 lg:grid-cols-[300px_minmax(0,1fr)] xl:gap-16">

  {/* Left: Dashboard Menu */}
  <div className="grid grid-cols-2 justify-items-center gap-x-6 gap-y-10 pt-5">
    <ProfileButton />
    <UploadButton />
    <MyDocumentsButton />
    <LegalResearchButton />
  </div>

  {/* Right: MegAI AI Chat */}
  <div className="min-w-0">
    <AIChat />
  </div>

</div>
    </main>
  );
}