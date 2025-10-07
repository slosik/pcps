import { useEffect } from "react"
import { useNavigate } from "@tanstack/react-router"

export function useRequireAdmin() {
  const navigate = useNavigate()
  useEffect(() => {
    const hasAccess =
      typeof window !== "undefined" && localStorage.getItem("admins") === "1"
    if (!hasAccess) {
      navigate({ to: "/admin" })
    }
  }, [navigate])
}
