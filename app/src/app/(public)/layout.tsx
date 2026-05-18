export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="border-b border-foreground/10 px-8 sm:px-16 py-5 flex items-center justify-between sticky top-0 bg-background/90 backdrop-blur-sm z-50">
        <span
          style={{ fontFamily: "var(--font-manrope)" }}
          className="font-extrabold text-lg tracking-widest uppercase text-foreground"
        >
          FroNet
        </span>
        <nav className="flex items-center gap-8">
          <a
            href="/login"
            className="text-xs uppercase tracking-widest text-foreground/50 hover:text-foreground transition-colors"
          >
            Login
          </a>
          <a
            href="/signup"
            className="text-xs uppercase tracking-widest bg-brand text-background px-5 py-2.5 font-bold hover:opacity-90 transition-opacity"
          >
            Get Started
          </a>
        </nav>
      </header>

      <main className="flex-1">
        {children}
      </main>

      <footer className="border-t border-foreground/10 px-8 sm:px-16 py-6 flex items-center justify-between">
        <span
          style={{ fontFamily: "var(--font-manrope)" }}
          className="font-extrabold text-sm tracking-widest uppercase"
        >
          FroNet
        </span>
        <p className="text-xs text-foreground/30">
          © {new Date().getFullYear()} FroNet. All rights reserved.
        </p>
      </footer>
    </div>
  );
}