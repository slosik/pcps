import { Outlet, useRouterState } from "@tanstack/react-router"
import { Suspense } from "react"
import { Navbar } from "./Navbar"
import { Footer } from "./Footer"
import { NotFoundPage } from "../pages/ErrorPage"
import { LoadingSpinner } from "./LoadingSpinner"
import { useEffect } from "react"

export function RootLayout() {
  const routerState = useRouterState()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [routerState.location.pathname])

  return (
    <div className="min-h-screen bg-white flex flex-col font-dm-sans">
      <Navbar />
      <div className="flex-1">
        <Suspense
          fallback={<LoadingSpinner text="Ładowanie strony..." className="py-16" />}
        >
          <Outlet />
        </Suspense>
      </div>
      <Footer />
    </div>
  )
}

export function RootLayoutErrorComponent() {
  return <NotFoundPage />
}
