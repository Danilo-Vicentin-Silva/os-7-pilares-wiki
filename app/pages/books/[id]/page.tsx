import { notFound } from "next/navigation"
import Image from "next/image"
import Link from "next/link"
import { ArrowLeft, ArrowUpRight, BookOpen, ScrollText } from "lucide-react"
import ShareButton from "@/app/components/ShareButton"
import FavoriteButton from "@/app/components/favoriteButton"
import books from "@/app/data/books"

interface BookPageProps {
  params: Promise<{ id: string }>
}

export default async function BookPage({ params }: BookPageProps) {
  const { id } = await params
  const book = books.find((item) => item.id.toString() === id)

  if (!book || !book.releaseDate) notFound()

  return (
    <main className="page-container">
      <Link className="text-link" href="/pages/books-list">
        <ArrowLeft size={16} aria-hidden="true" />
        Voltar para os livros
      </Link>

      <article className="book-detail book-detail-page">
        <Image
          src={book.image}
          alt={`Capa de ${book.title}`}
          width={660}
          height={990}
          className="book-detail-cover"
          priority
          sizes="(max-width: 640px) 220px, (max-width: 900px) 35vw, 330px"
        />

        <div className="book-detail-copy">
          <span className="eyebrow">Livro 1 · Fantasia épica</span>
          <h1>{book.title}</h1>
          <h2>Danilo Vicentin da Silva</h2>
          <p>{book.description}</p>

          <div className="book-detail-actions">
            <a
              className="button-primary"
              href="https://a.co/d/eRoZtnP"
              target="_blank"
              rel="noopener noreferrer"
            >
              <BookOpen size={17} aria-hidden="true" />
              Encontrar o livro
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
            <ShareButton />
            <FavoriteButton />
          </div>

          <div className="book-facts" aria-label="Detalhes da edição">
            <div>
              <strong>{book.pages}</strong>
              <span>páginas</span>
            </div>
            <div>
              <strong>{book.releaseDate}</strong>
              <span>ano de publicação</span>
            </div>
            <div>
              <strong>Português</strong>
              <span>idioma</span>
            </div>
            <div>
              <strong>Publicação independente</strong>
              <span>Amazon KDP</span>
            </div>
          </div>
          {book.ASIN && <p className="book-asin">ASIN: {book.ASIN}</p>}

          <section className="book-synopsis">
            <h2>
              <ScrollText
                size={20}
                aria-hidden="true"
              />
              A história
            </h2>
            <p>{book.largeDescription ?? book.description}</p>
          </section>
        </div>
      </article>
    </main>
  )
}
