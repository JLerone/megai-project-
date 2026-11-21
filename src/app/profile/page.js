import { Suspense } from "react";
import { auth } from "../../lib/auth";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import ProfilePage from "../../components/ProfilePage";

async function ProtectedProfile() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session?.user) {
    redirect("/");
  }

  if (!session.user.emailVerified) {
    redirect("/");
  }

  return <ProfilePage />;
}

export default function Page() {
  return (
    <Suspense
      fallback={
        <main className="flex min-h-screen items-center justify-center">
          Loading your MegAI profile...
        </main>
      }
    >
      <ProtectedProfile />
    </Suspense>
  );
}