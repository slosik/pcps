import { createRootRoute, createRoute, createRouter } from "@tanstack/react-router"
import { lazy } from "react"
import { RootLayout, RootLayoutErrorComponent } from "./components/RootLayout"
import { NotFoundPage } from "./pages/ErrorPage"

// Lazy load page components
const HomePage = lazy(() =>
  import("./pages/HomePage").then(m => ({ default: m.HomePage }))
)
const SupportFormPage = lazy(() =>
  import("./pages/SupportFormPage").then(m => ({ default: m.SupportFormPage }))
)
const ContactPage = lazy(() =>
  import("./pages/ContactPage").then(m => ({ default: m.ContactPage }))
)
const ChildrenPage = lazy(() =>
  import("./pages/ChildrenPage").then(m => ({ default: m.ChildrenPage }))
)
const YoungAdultsPage = lazy(() =>
  import("./pages/YoungAdultsPage").then(m => ({ default: m.YoungAdultsPage }))
)
const FosterFamilyPage = lazy(() =>
  import("./pages/FosterFamilyPage").then(m => ({ default: m.FosterFamilyPage }))
)
const AdminPage = lazy(() =>
  import("./pages/admin/AdminPage").then(m => ({ default: m.AdminPage }))
)
const KidsAdminPage = lazy(() =>
  import("./pages/admin/KidsAdminPage").then(m => ({ default: m.KidsAdminPage }))
)
const YoungAdultsAdminPage = lazy(() =>
  import("./pages/admin/YoungAdultsAdminPage").then(m => ({
    default: m.YoungAdultsAdminPage
  }))
)
const FosterFamiliesAdminPage = lazy(() =>
  import("./pages/admin/FosterFamiliesAdminPage").then(m => ({
    default: m.FosterFamiliesAdminPage
  }))
)
const PartnersAdminPage = lazy(() =>
  import("./pages/admin/PartnersAdminPage").then(m => ({ default: m.PartnersAdminPage }))
)
const AdminLoginPage = lazy(() =>
  import("./pages/admin/AdminLoginPage").then(m => ({ default: m.AdminLoginPage }))
)

export const rootRoute = createRootRoute({
  component: RootLayout,
  errorComponent: RootLayoutErrorComponent,
  notFoundComponent: NotFoundPage
})

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: HomePage
})

const childrenRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/dzieci",
  component: ChildrenPage
})

const youngAdultsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/mlodzi-dorosli",
  component: YoungAdultsPage
})

const fosterFamilyRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/rodzina-zastepcza",
  component: FosterFamilyPage
})

const contactRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/kontakt",
  component: ContactPage
})

const adminRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/admin",
  component: AdminLoginPage
})

const adminPanelRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/admin/panel",
  component: AdminPage
})

const adminKidsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/admin/dzieci",
  component: KidsAdminPage
})

const adminYoungAdultsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/admin/mlodzi-dorosli",
  component: YoungAdultsAdminPage
})

const adminFosterFamiliesRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/admin/rodziny-zastepcze",
  component: FosterFamiliesAdminPage
})

const adminPartnersRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/admin/partnerzy",
  component: PartnersAdminPage
})

const notFoundRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/404",
  component: NotFoundPage
})

const routeTree = rootRoute.addChildren([
  indexRoute,
  childrenRoute,
  youngAdultsRoute,
  fosterFamilyRoute,
  contactRoute,
  adminRoute,
  adminPanelRoute,
  adminKidsRoute,
  adminYoungAdultsRoute,
  adminFosterFamiliesRoute,
  adminPartnersRoute,
  notFoundRoute
])

export const router = createRouter({ routeTree })

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router
  }
}
