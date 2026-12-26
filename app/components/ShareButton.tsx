"use client"

import { useState } from "react"
import { Share2 } from "lucide-react"

export default function ShareButton() {
  const [status, setStatus] = useState("")

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href)
      setStatus("Link copiado!")
    } catch {
      setStatus("Não foi possível copiar o link.")
    }

    window.setTimeout(() => setStatus(""), 2500)
  }

  return (
    <span className="share-button-wrap">
      <button
        type="button"
        onClick={handleCopy}
        className="icon-button"
        aria-label="Copiar link desta página"
      >
        <Share2 size={19} aria-hidden="true" />
      </button>
      {status && (
        <span className="share-status" role="status" aria-live="polite">
          {status}
        </span>
      )}
    </span>
  )
}
