import "./globals.css"
import Nav from "./components/Nav"
import Footer from "./components/Footer"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: {
    default: "Os 7 Pilares | A Jornada Além da Montanha",
    template: "%s | Os 7 Pilares",
  },
  description:
    "Explore o universo de Os 7 Pilares: uma fantasia épica de reinos, personagens e escolhas que podem mudar o destino da Grande Montanha.",
  icons: {
    icon: [
      { url: "/favicons/favicon-32x32.png", type: "image/png", sizes: "32x32" },
      { url: "/favicons/favicon-16x16.png", type: "image/png", sizes: "16x16" },
    ],
    apple: "/favicons/apple-touch-icon.png",
  },
  manifest: "/favicons/site.webmanifest",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt-br">
      <body>
        <Nav />
        {children}
        <Footer />
      </body>
    </html>
  )
}
