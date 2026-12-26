"use client"

import Image from "next/image"

interface BookCardProps {
  book: {
    id: number
    title: string
    image: string
  }
  isSelected: boolean
  onClick: () => void
}

export default function BookCard({ book, isSelected, onClick }: BookCardProps) {
  return (
    <button
      type="button"
      className="book-card-button"
      onClick={onClick}
      aria-pressed={isSelected}
    >
      <Image
        src={book.image}
        alt={`Capa de ${book.title}`}
        width={350}
        height={400}
        className="book-card-image"
        sizes="(max-width: 640px) 45vw, (max-width: 900px) 30vw, 25vw"
      />
      <span className="book-card-title">{book.title}</span>
    </button>
  )
}
