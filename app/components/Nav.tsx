"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { BookOpen, Home, Map, UserRound, Users } from "lucide-react"

const links = [
  { href: "/", label: "Início", Icon: Home },
  { href: "/pages/books-list", label: "Livros", Icon: BookOpen },
  { href: "/pages/caracters", label: "Personagens", Icon: Users },
  { href: "/pages/maps", label: "Mapas", Icon: Map },
  { href: "/pages/sobre-autor", label: "O autor", Icon: UserRound },
]

export default function Nav() {
  const pathname = usePathname()
  const [isHydrated, setIsHydrated] = useState(false)

  useEffect(() => {
    setIsHydrated(true)
  }, [])

  return (
    <nav className="site-nav" aria-label="Navegação principal">
      <Link className="brand" href="/" aria-label="Os 7 Pilares, página inicial">
        <Image src="/imagens/logo.webp" alt="" width={43} height={43} priority />
        <span className="brand-copy">
          <strong>Os 7 Pilares</strong>
          <span>Wiki oficial</span>
        </span>
      </Link>

      <ul className="nav-links">
        {links.map(({ href, label, Icon }) => {
          const isActive =
            isHydrated &&
            (pathname === href ||
              (href === "/pages/books-list" &&
                pathname.startsWith("/pages/books/")))

          return (
            <li key={href}>
              <Link
                href={href}
                className="nav-link"
                aria-current={isActive ? "page" : undefined}
                title={label}
              >
                <Icon size={20} strokeWidth={1.8} aria-hidden="true" />
                <span>{label}</span>
              </Link>
            </li>
          )
        })}
      </ul>

      <p className="nav-note">
        Entre na história.
        <br />
        Descubra o que sustenta o universo.
      </p>
    </nav>
  )
}
