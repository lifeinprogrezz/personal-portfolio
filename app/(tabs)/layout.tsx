import type React from "react"
import { Home } from "@/components/home"

// Home lives in the layout, so it stays mounted and can animate from one tab to the next
export default function TabsLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Home />
      {children}
    </>
  )
}
