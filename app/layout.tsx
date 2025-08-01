import "./globals.css"
import { Geist } from "next/font/google"
import type React from "react"
import type { Metadata } from "next"
import MouseMoveEffect from "@/components/mouse-move-effect"

const geist = Geist({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Infinite Systems",
  description: "Infinite Systems delivers innovative, high-performance software solutions for businesses of the future.",
    generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark">
      <body className={`${geist.className} bg-background text-foreground antialiased`}>
        <MouseMoveEffect />
        {children}
      </body>
    </html>
  )
}
