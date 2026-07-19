import { Outlet, useRouter } from "@tanstack/react-router";
import { Toaster } from "sonner";
import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui";

// Root shell: just the outlet + a single global toast host. Layout (nav/
// footer) is applied per route-group in AppLayout / AuthLayout, since the
// auth split-screen pages intentionally go full-bleed without nav chrome.
export function RootComponent() {
  return (
    <>
      <Outlet />
      <Toaster
        position="top-center"
        toastOptions={{
          classNames: {
            success: "!bg-brand-green !text-white !border-brand-green",
            error: "!bg-destructive !text-destructive-foreground !border-destructive",
          },
        }}
      />
    </>
  );
}

// 404 — spec section 7: giant serif italic numerals, "This trail doesn't exist"
export function NotFoundPage() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center px-6 text-center">
      <p className="font-serif text-8xl italic text-brand-green">404</p>
      <h1 className="mt-4 font-serif text-3xl text-ink">This trail doesn't exist</h1>
      <p className="mt-2 max-w-sm text-sm text-stone-500">
        The page you're looking for may have moved, or the link might be off. Let's get you back
        on the path.
      </p>
      <Button asChild className="mt-8">
        <Link to="/">Return home</Link>
      </Button>
    </div>
  );
}

// Route error boundary — spec section 7: "This page didn't load" + Try again
// (invalidates the router) + Go home.
export function RouteErrorBoundary({ error }: { error: Error }) {
  const router = useRouter();

  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center px-6 text-center">
      <h1 className="font-serif text-3xl text-ink">This page didn't load</h1>
      <p className="mt-2 max-w-sm text-sm text-stone-500">
        {error?.message || "Something went wrong while loading this page."}
      </p>
      <div className="mt-8 flex gap-3">
        <Button variant="outline-earth" onClick={() => router.invalidate()}>
          Try again
        </Button>
        <Button asChild>
          <Link to="/">Go home</Link>
        </Button>
      </div>
    </div>
  );
}
