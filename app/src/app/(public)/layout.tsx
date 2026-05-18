export default function WebsiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="border-b px-6 py-4 flex items-center justify-between">
        <span className="font-semibold text-lg">FroNet</span>
        <nav className="flex gap-4">
          <a href="/login" className="text-sm text-foreground/70 hover:text-foreground">
            Login
          </a>
          <a href="/signup" className="text-sm bg-brand text-white px-4 py-1.5 rounded-md hover:opacity-90">
            Sign Up
          </a>
        </nav>
      </header>

      <main className="flex-1">
        {children}
      </main>

      <footer className="border-t px-6 py-4 text-sm text-foreground/50 text-center">
        © {new Date().getFullYear()} MyApp. All rights reserved.
      </footer>
    </div>
  );
}