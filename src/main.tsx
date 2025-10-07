import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import { RouterProvider } from "@tanstack/react-router"
import { router } from "./router"
import "./App.css"

// Only load devtools in development
if (import.meta.env.DEV) {
  import("@tanstack/router-devtools").then(({ RouterDevtools }) => {
    RouterDevtools({ router })
  })
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
)
