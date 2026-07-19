import { createRootRoute, createRoute, createRouter } from "@tanstack/react-router";
import { RootComponent, NotFoundPage, RouteErrorBoundary } from "@/routes/Root";
import { AppLayout } from "@/routes/AppLayout";
import { AuthLayout } from "@/routes/AuthLayout";
import { Home } from "@/routes/Home";
import { Explore } from "@/routes/Explore";
import { DestinationDetail } from "@/routes/DestinationDetail";
import { SubmitGem } from "@/routes/SubmitGem";
import { About } from "@/routes/About";
import { Login } from "@/routes/auth/Login";
import { Register } from "@/routes/auth/Register";

const rootRoute = createRootRoute({
  component: RootComponent,
  notFoundComponent: NotFoundPage,
});

// Main app layout (nav + footer)
const appLayoutRoute = createRoute({
  getParentRoute: () => rootRoute,
  id: "app-layout",
  component: AppLayout,
  errorComponent: RouteErrorBoundary,
});

const homeRoute = createRoute({
  getParentRoute: () => appLayoutRoute,
  path: "/",
  component: Home,
});

const exploreRoute = createRoute({
  getParentRoute: () => appLayoutRoute,
  path: "/explore",
  component: Explore,
  validateSearch: (search: Record<string, unknown>): { q?: string; category?: string } => ({
    q: typeof search.q === "string" ? search.q : undefined,
    category: typeof search.category === "string" ? search.category : undefined,
  }),
});

const destinationDetailRoute = createRoute({
  getParentRoute: () => appLayoutRoute,
  path: "/destinations/$slug",
  component: DestinationDetail,
});

const submitRoute = createRoute({
  getParentRoute: () => appLayoutRoute,
  path: "/submit",
  component: SubmitGem,
});

const aboutRoute = createRoute({
  getParentRoute: () => appLayoutRoute,
  path: "/about",
  component: About,
});

// Auth split-screen layout (no nav/footer)
const authLayoutRoute = createRoute({
  getParentRoute: () => rootRoute,
  id: "auth-layout",
  component: AuthLayout,
  errorComponent: RouteErrorBoundary,
});

const loginRoute = createRoute({
  getParentRoute: () => authLayoutRoute,
  path: "/auth/login",
  component: Login,
});

const registerRoute = createRoute({
  getParentRoute: () => authLayoutRoute,
  path: "/auth/register",
  component: Register,
});

const routeTree = rootRoute.addChildren([
  appLayoutRoute.addChildren([
    homeRoute,
    exploreRoute,
    destinationDetailRoute,
    submitRoute,
    aboutRoute,
  ]),
  authLayoutRoute.addChildren([loginRoute, registerRoute]),
]);

export const router = createRouter({
  routeTree,
  defaultNotFoundComponent: NotFoundPage,
  defaultPreload: "intent",
});

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}
