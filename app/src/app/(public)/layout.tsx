export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="border-b border-foreground/10 px-4 sm:px-16 py-5 flex items-center justify-between sticky top-0 bg-background/90 backdrop-blur-sm z-50">
        <span
          style={{ fontFamily: "var(--font-manrope)" }}
          className="font-bold text-lg tracking-widest uppercase text-foreground"
        >
          FroNet
        </span>
        <nav className="flex items-center gap-2 sm:gap-8">
          <a
            href="/login"
            className="text-xs uppercase tracking-widest text-foreground/50 hover:text-foreground transition-colors"
          >
            Login
          </a>
          <a
             href="/signup"
             className="text-xs text-center uppercase tracking-widest bg-brand text-foreground p-1 sm:px-5 sm:py-2.5 hover:ring-1 hover:ring-foreground "
          >
            Sign Up
         </a>
        </nav>
      </header>

      <main className="flex-1">{children}</main>

      <footer className="border-t border-foreground/10">
        {/* TOP ROW */}
        <div className="px-8 sm:px-16 py-6 flex items-center justify-between border-b border-foreground/10 gap-2">
          <span
            style={{ fontFamily: "var(--font-manrope)" }}
            className="font-extrabold text-sm tracking-widest uppercase"
          >
            FroNet
          </span>
          <p className="text-xs text-foreground/40">
            © {new Date().getFullYear()} FroNet. All rights reserved.
          </p>
        </div>

        {/* BOTTOM ROW */}
        <div className="px-8 sm:px-16 py-4 flex items-center justify-between gap-6">
          <div className="flex items-center gap-6">
            <a
              href="/privacy-policy"
              className="text-xs text-foreground/50 hover:text-foreground transition-colors"
            >
              Privacy Policy
            </a>
            <a
              href="/terms-of-use"
              className="text-xs text-foreground/50 hover:text-foreground transition-colors"
            >
              Terms of Use
            </a>
          </div>
          <div className="flex items-center gap-5">
            {/* X / TWITTER */}
            <a
              href="#"
              className="text-foreground/50 hover:text-foreground transition-colors"
              aria-label="X (Twitter)"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.746l7.73-8.835L1.254 2.25H8.08l4.253 5.622 5.911-5.622Zm-1.161 17.52h1.833L7.084 4.126H5.117Z" />
              </svg>
            </a>
            {/* INSTAGRAM */}
            <a
              href="#"
              className="text-foreground/50 hover:text-foreground transition-colors"
              aria-label="Instagram"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069Zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073Zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324ZM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8Zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881Z" />
              </svg>
            </a>
            {/* FACEBOOK */}
            <a
              href="#"
              className="text-foreground/50 hover:text-foreground transition-colors"
              aria-label="Facebook"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073Z" />
              </svg>
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}


          // <a
          //   href="/signup"
          //   className="text-xs uppercase tracking-widest bg-brand text-foreground px-5 py-2.5 font-semibold hover:ring-1 hover:ring-foreground "
          // >
          //   Get Connected
          // </a>