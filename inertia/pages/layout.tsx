import type React from "react"
import { Toaster } from "sonner"

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <>
         <Toaster position="top-center" className="!bg-primary" style={{ background: 'red'}}  />

      {children}
    </>
  )
}
