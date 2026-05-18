"use client";

import { useRouter } from "next/navigation";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();

  function handleLogout() {
    // REPLACE WITH YOUR ACTUAL LOGOUT LOGIC (clear cookie/session)
    router.push("/login");
  }

  return (
    <div className="min-h-screen flex">

      {/* SIDEBAR */}
      <aside className="w-60 border-r flex flex-col px-4 py-6 gap-6">
        <span className="font-semibold text-lg px-2">MyApp</span>
        <nav className="flex flex-col gap-1">
          <a
            href="/dashboard"
            className="text-sm px-2 py-2 rounded-md hover:bg-foreground/5 font-medium"
          >
            Dashboard
          </a>
          <a
            href="/dashboard/settings"
            className="text-sm px-2 py-2 rounded-md hover:bg-foreground/5"
          >
            Settings
          </a>
        </nav>
        <div className="mt-auto">
          <button
            onClick={handleLogout}
            className="text-sm px-2 py-2 w-full text-left rounded-md hover:bg-foreground/5 text-foreground/60"
          >
            Log Out
          </button>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <div className="flex-1 flex flex-col">
        <header className="border-b px-6 py-4 flex items-center justify-between">
          <h1 className="text-sm font-medium text-foreground/60">Dashboard</h1>
        </header>
        <main className="flex-1 px-6 py-8">
          {children}
        </main>
      </div>

    </div>
  );
}