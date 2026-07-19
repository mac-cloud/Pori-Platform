import { Outlet } from "@tanstack/react-router";
import { Nav, Footer } from "@/components/layout";

export function AppLayout() {
  return (
    <div className="flex min-h-screen flex-col">
      <Nav />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
