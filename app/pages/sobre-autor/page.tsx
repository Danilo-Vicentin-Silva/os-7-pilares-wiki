import { Github, Instagram, Linkedin, Twitter } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

const socialLinks = [
  {
    href: "https://www.instagram.com/danilo_vicentin_silva/",
    label: "Instagram de Danilo",
    Icon: Instagram,
  },
  {
    href: "https://x.com/DaniloVicentinS",
    label: "Perfil de Danilo no X",
    Icon: Twitter,
  },
  {
    href: "https://www.linkedin.com/in/danilo-vicentin-da-silva-16a84022b/",
    label: "LinkedIn de Danilo",
    Icon: Linkedin,
  },
  {
    href: "https://github.com/Danilo-Vicentin-Silva",
    label: "GitHub de Danilo",
    Icon: Github,
  },
]

export default function SobreAutor() {
  return (
    <main className="page-container">
      <span className="eyebrow">Quem conta a história</span>
      <h1 className="page-heading">Sobre o autor</h1>
      <p className="page-intro">
        Conheça quem criou o mundo, os reinos e as histórias de Os 7 Pilares.
      </p>

      <article className="author-card">
        <Image
          src="/imagens/autor.webp"
          alt="Danilo Vicentin da Silva"
          width={520}
          height={620}
          className="author-photo"
          priority
          sizes="(max-width: 640px) 250px, 260px"
        />
        <div className="author-bio">
          <span className="eyebrow">Autor brasileiro</span>
          <h2>Danilo Vicentin da Silva</h2>
          <p>
            Eterno estudante de programação, desenhista, piloto de kart nas
            horas vagas e autor de <em>Os 7 Pilares</em>, uma trilogia que vem
            escrevendo desde 2019. Uma história imaginada desde a infância que,
            após anos, tornou realidade o sonho de escrever um livro.
          </p>
          <p>
            Danilo gosta de criar histórias épicas que vão além das páginas e
            fazem o leitor refletir sobre os segredos escondidos nas
            entrelinhas. Para aproximar os leitores desse universo, criou esta
            wiki: um lugar para conhecer personagens, mapas e mistérios do
            continente de Genewins.
          </p>
          <nav className="social-links" aria-label="Redes sociais do autor">
            {socialLinks.map(({ href, label, Icon }) => (
              <Link
                key={href}
                className="social-link"
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
              >
                <Icon size={19} aria-hidden="true" />
              </Link>
            ))}
          </nav>
        </div>
      </article>
    </main>
  )
}
