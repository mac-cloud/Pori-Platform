import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { to: "/", label: "Home" },
  { to: "/explore", label: "Explore" },
  { to: "/submit", label: "Submit a gem" },
  { to: "/about", label: "About" },
] as const;

/* ---------------------------------------------------------------------------
   Nav — 80px height, bone/85 backdrop-blur sticky, logo left, links center,
   Sign in + gold CTA right. Collapses to hamburger below 768px.
   --------------------------------------------------------------------------- */

export function Nav() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 h-20 border-b border-stone-200/60 bg-bone/85 backdrop-blur-md">
      <div className="mx-auto flex h-full max-w-7xl items-center justify-between px-6">
        <Link to="/" className="flex items-center gap-1.5 font-serif text-2xl italic text-brand-green">
          Pori
          <span className="mb-3 h-1.5 w-1.5 rounded-full bg-brand-gold" />
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className="text-sm font-medium text-ink transition-colors hover:text-brand-green"
              activeProps={{ className: "text-brand-green" }}
              activeOptions={{ exact: link.to === "/" }}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <Link to="/auth/login" className="text-sm font-medium text-ink hover:text-brand-green">
            Sign in
          </Link>
          <Button asChild size="sm">
            <Link to="/submit">Submit a gem</Link>
          </Button>
        </div>

        <button
          type="button"
          aria-label="Open menu"
          onClick={() => setMobileOpen(true)}
          className="flex h-10 w-10 items-center justify-center rounded-full hover:bg-bone-alt md:hidden"
        >
          <Menu className="h-5 w-5" />
        </button>
      </div>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 bg-bone md:hidden">
          <div className="flex h-20 items-center justify-between px-6">
            <span className="font-serif text-2xl italic text-brand-green">Pori</span>
            <button
              type="button"
              aria-label="Close menu"
              onClick={() => setMobileOpen(false)}
              className="flex h-10 w-10 items-center justify-center rounded-full hover:bg-bone-alt"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
          <nav className="flex flex-col gap-1 px-6">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-3 py-3 font-serif text-2xl italic text-ink hover:bg-bone-alt"
              >
                {link.label}
              </Link>
            ))}
            <Link
              to="/auth/login"
              onClick={() => setMobileOpen(false)}
              className="mt-4 rounded-xl px-3 py-3 text-sm font-medium text-ink hover:bg-bone-alt"
            >
              Sign in
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}

/* ---------------------------------------------------------------------------
   Footer — dark brand-green bg, 3 link columns, newsletter, Swahili tagline
   --------------------------------------------------------------------------- */

export function Footer() {
  return (
    <footer className="bg-brand-green text-white">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-4">
          <div className="md:col-span-1">
            <span className="font-serif text-2xl italic">Pori</span>
            <p className="mt-3 text-sm text-white/70">
              A field guide to Kenya's hidden gems, written by the people who found them.
            </p>
          </div>

          <FooterColumn
            title="Explore"
            links={[
              { label: "All destinations", to: "/explore" },
              { label: "Submit a gem", to: "/submit" },
              { label: "Categories", to: "/explore" },
            ]}
          />
          <FooterColumn
            title="Community"
            links={[
              { label: "About Pori", to: "/about" },
              { label: "Contributor guide", to: "/submit" },
              { label: "Sign in", to: "/auth/login" },
            ]}
          />

          <div>
            <h4 className="micro-label text-white/60">Stay in the loop</h4>
            <p className="mt-3 text-sm text-white/70">New gems, once a month. No spam.</p>
            <form
              className="mt-4 flex gap-2"
              onSubmit={(e) => e.preventDefault()}
            >
              <input
                type="email"
                required
                placeholder="you@example.com"
                className="h-11 w-full rounded-full border border-white/20 bg-white/10 px-4 text-sm text-white placeholder:text-white/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold"
              />
              <button
                type="submit"
                className="h-11 shrink-0 rounded-full bg-brand-gold px-5 text-sm font-semibold text-ink hover:bg-brand-gold-hover"
              >
                Join
              </button>
            </form>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-white/50 md:flex-row">
          <p>© {new Date().getFullYear()} Pori. All rights reserved.</p>
          <p className="italic">Safari njema — happy travels.</p>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: { label: string; to: string }[];
}) {
  return (
    <div>
      <h4 className="micro-label text-white/60">{title}</h4>
      <ul className="mt-3 space-y-2">
        {links.map((link) => (
          <li key={link.label}>
            <Link to={link.to} className={cn("text-sm text-white/80 hover:text-white")}>
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
