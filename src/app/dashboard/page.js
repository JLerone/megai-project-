
import { Suspense } from "react";
import { auth } from "../../lib/auth";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import Dashboard from "../../components/Dashboard";
async function ProtectedDashboard() {
  // Проверяем сессию через Better Auth
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  // Если пользователь не авторизован
  if (!session?.user) {
    redirect("/");
  }

  // Если email не подтверждён
  if (!session.user.emailVerified) {
    redirect("/");
  }

  // Показываем личный кабинет
  return <Dashboard />;
}

export default function DashboardPage() {
  return (
    <Suspense
      fallback={
        <main className="min-h-screen bg-slate-50 flex items-center justify-center">
          <p className="text-slate-600">
            Loading your MegAI dashboard...
          </p>
        </main>
      }
    >
      <ProtectedDashboard />
    </Suspense>
  );
}
