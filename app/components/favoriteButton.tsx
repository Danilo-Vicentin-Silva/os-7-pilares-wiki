"use client"

import { useState } from "react"
import { Heart } from "lucide-react"

export default function FavoriteButton() {
  const [favorited, setFavorited] = useState(false)

  return (
    <button
      type="button"
      onClick={() => setFavorited((current) => !current)}
      className="icon-button"
      aria-label={favorited ? "Remover dos favoritos" : "Adicionar aos favoritos"}
      aria-pressed={favorited}
      title={favorited ? "Remover dos favoritos" : "Adicionar aos favoritos"}
    >
      <Heart
        size={19}
        fill={favorited ? "currentColor" : "none"}
        aria-hidden="true"
      />
    </button>
  )
}
