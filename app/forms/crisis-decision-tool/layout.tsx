import type { Metadata } from "next"
import type { ReactNode } from "react"

export const metadata: Metadata = {
  title: "Crisis Prevention and Decision Tool (Preview)",
  description: "Preview, in testing. Crisis prevention and decision support for Refuge House foster parents and staff.",
}

export default function Layout({ children }: { children: ReactNode }) {
  return children
}
