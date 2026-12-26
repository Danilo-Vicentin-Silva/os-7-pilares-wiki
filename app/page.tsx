import Image from "next/image"
import Link from "next/link"
import { ArrowRight, BookOpen, Compass, Map, ScrollText, Users } from "lucide-react"
import books from "./data/books"

const featuredBook = books[0]

export default function Home() {
  return (
    <main>
      <section className="home-hero">
        <div className="hero-copy">
          <span className="eyebrow">Fantasia épica brasileira</span>
          <h1>
            Os 7 Pilares
            <span>A Jornada Além da Montanha</span>
          </h1>
          <p>
            Uma missão esquecida, reinos à beira da guerra e uma força antiga
            que sustenta o universo. A jornada de Oséias começa aqui.
          </p>
          <div className="hero-actions">
            <a
              className="button-primary"
              href="https://a.co/d/eRoZtnP"
              target="_blank"
              rel="noopener noreferrer"
            >
              <BookOpen size={17} aria-hidden="true" />
              Encontrar o livro
              <ArrowRight size={16} aria-hidden="true" />
            </a>
            <Link className="button-secondary" href="/pages/books/1">
              Conheça a história
            </Link>
          </div>
          <div className="hero-meta" aria-label="Detalhes do livro">
            <span>
              <ScrollText size={16} aria-hidden="true" />
              284 páginas
            </span>
            <span>
              <Compass size={16} aria-hidden="true" />
              Uma nova fantasia para explorar
            </span>
          </div>
        </div>

        <div className="hero-art">
          <Image
            className="hero-cover"
            src={featuredBook.image}
            alt={`Capa de ${featuredBook.title}`}
            width={500}
            height={750}
            priority
            sizes="(max-width: 640px) 165px, (max-width: 900px) 210px, 240px"
          />
        </div>
      </section>

      <div className="page-container">
        <section className="section-block" aria-labelledby="featured-heading">
          <div className="section-topline">
            <div>
              <span className="eyebrow">Comece por aqui</span>
              <h2 id="featured-heading">A primeira jornada</h2>
            </div>
            <Link className="text-link" href="/pages/books-list">
              Ver a saga <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
          <article className="book-preview">
            <Image
              src={featuredBook.image}
              alt={`Capa de ${featuredBook.title}`}
              width={300}
              height={450}
              priority
              sizes="(max-width: 640px) 92px, 150px"
            />
            <div>
              <span className="eyebrow">Livro 1 · 2024</span>
              <h3>{featuredBook.title}</h3>
              <p>{featuredBook.description}</p>
              <Link className="text-link" href="/pages/books/1">
                Descubra os detalhes <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </article>
        </section>

        <section className="section-block" aria-labelledby="explore-heading">
          <div className="section-topline">
            <div>
              <span className="eyebrow">O universo</span>
              <h2 id="explore-heading">Há muito além da montanha</h2>
            </div>
          </div>
          <div className="explore-grid">
            <Link className="explore-card" href="/pages/maps">
              <Map size={25} strokeWidth={1.7} aria-hidden="true" />
              <h3>Terras e reinos</h3>
              <p>Explore os mapas de Genewins e da Grande Montanha.</p>
            </Link>
            <Link className="explore-card" href="/pages/caracters">
              <Users size={25} strokeWidth={1.7} aria-hidden="true" />
              <h3>Quem faz a história</h3>
              <p>Conheça os personagens e descubra suas motivações.</p>
            </Link>
            <Link className="explore-card" href="/pages/sobre-autor">
              <ScrollText size={25} strokeWidth={1.7} aria-hidden="true" />
              <h3>Por trás das páginas</h3>
              <p>Conheça Danilo e a origem deste universo fantástico.</p>
            </Link>
          </div>
        </section>
      </div>
    </main>
  )
}
