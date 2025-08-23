import type React from "react"
import { Toaster } from "~/ui/atom/toaster"
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <>
    <Toaster />
      {children}
    </>
  )
}
