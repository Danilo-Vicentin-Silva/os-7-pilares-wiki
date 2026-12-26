"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowRight, Clock3 } from "lucide-react"
import books from "../../data/books"
import BookCard from "../../components/BookCard"

export default function BooksList() {
  const [selectedIndex, setSelectedIndex] = useState(0)
  const selectedBook = books[selectedIndex]
  const isAvailable = Boolean(selectedBook.releaseDate)

  return (
    <main className="page-container">
      <span className="eyebrow">A saga</span>
      <h1 className="page-heading">Livros de Os 7 Pilares</h1>
      <p className="page-intro">
        Cada volume revela novas escolhas, alianças e mistérios deste universo.
        Escolha um livro para saber mais.
      </p>

      <div className="book-page-grid" aria-label="Livros da saga">
        {books.map((book, index) => (
          <BookCard
            key={book.id}
            book={book}
            isSelected={selectedIndex === index}
            onClick={() => setSelectedIndex(index)}
          />
        ))}
      </div>

      <section className="selected-book" aria-live="polite">
        <div>
          <span className="eyebrow">
            {isAvailable ? "Disponível para ler" : "Próximo volume"}
          </span>
          <h2>{selectedBook.title}</h2>
          <p>{selectedBook.description}</p>
        </div>
        {isAvailable ? (
          <Link className="button-primary" href={`/pages/books/${selectedBook.id}`}>
            Explorar livro <ArrowRight size={16} aria-hidden="true" />
          </Link>
        ) : (
          <span className="button-secondary" aria-label="Livro ainda não disponível">
            <Clock3 size={16} aria-hidden="true" />
            Em breve
          </span>
        )}
      </section>
    </main>
  )
}
