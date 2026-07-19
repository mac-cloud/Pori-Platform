import { Link, Outlet } from "@tanstack/react-router";

export function AuthLayout() {
  return (
    <div className="grid min-h-screen grid-cols-1 md:grid-cols-2">
      <div className="relative hidden md:block">
        <img
          src="https://images.unsplash.com/photo-1516426122078-c23e76319801?w=1600"
          alt="Kerio Valley Escarpment, Kenya"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-black/30" />
        <div className="absolute left-10 top-10">
          <Link to="/" className="font-serif text-2xl italic text-white">
            Pori
          </Link>
        </div>
        <blockquote className="absolute bottom-14 left-10 right-10 font-serif text-3xl italic leading-snug text-white">
          "Kenya is more than the places everyone already knows."
        </blockquote>
      </div>

      <div className="flex items-center justify-center px-6 py-16">
        <div className="w-full max-w-sm">
          <Link to="/" className="mb-8 block font-serif text-2xl italic text-brand-green md:hidden">
            Pori
          </Link>
          <Outlet />
        </div>
      </div>
    </div>
  );
}
