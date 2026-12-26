"use client"

import { useEffect, useRef, useState } from "react"
import { X } from "lucide-react"
import { characters } from "@/app/data/caracters"
import type { Character } from "@/app/data/caracters"

export default function CharactersPage() {
  const [selectedCharacter, setSelectedCharacter] = useState<Character | null>(
    null
  )
  const closeButtonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!selectedCharacter) return

    const previousOverflow = document.body.style.overflow
    const previousActiveElement =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedCharacter(null)
    }

    document.body.style.overflow = "hidden"
    closeButtonRef.current?.focus()
    window.addEventListener("keydown", closeOnEscape)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener("keydown", closeOnEscape)
      previousActiveElement?.focus()
    }
  }, [selectedCharacter])

  return (
    <main className="page-container">
      <span className="eyebrow">Rostos da jornada</span>
      <h1 className="page-heading">Personagens</h1>
      <p className="page-intro">
        Heróis, aliados e adversários. Cada um carrega uma história — e uma
        escolha capaz de mudar o destino dos reinos.
      </p>

      <div className="characters-grid">
        {characters.map((character) => (
          <button
            type="button"
            key={character.id}
            className="character-card"
            onClick={() => setSelectedCharacter(character)}
            aria-haspopup="dialog"
          >
            <span className="character-initial" aria-hidden="true">
              {character.name[0]}
            </span>
            <h2>{character.name}</h2>
            <p>{character.shortDescription}</p>
          </button>
        ))}
      </div>

      {selectedCharacter && (
        <div className="modal-backdrop">
          <section
            className="character-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="character-name"
          >
            <button
              ref={closeButtonRef}
              type="button"
              className="modal-close"
              onClick={() => setSelectedCharacter(null)}
              aria-label="Fechar detalhes do personagem"
            >
              <X size={21} aria-hidden="true" />
            </button>
            <span className="eyebrow">Personagem</span>
            <h2 id="character-name">{selectedCharacter.name}</h2>
            <p>{selectedCharacter.fullDescription}</p>
            <div className="character-details">
              <div>
                <strong>Raça</strong>
                <span>{selectedCharacter.race}</span>
              </div>
              <div>
                <strong>Cor dos olhos</strong>
                <span>{selectedCharacter.eyeColor || "Desconhecida"}</span>
              </div>
              <div>
                <strong>Habilidades</strong>
                <span>
                  {selectedCharacter.abilities.length
                    ? selectedCharacter.abilities.join(", ")
                    : "Nenhuma habilidade conhecida"}
                </span>
              </div>
            </div>
          </section>
        </div>
      )}
    </main>
  )
}
