"use client"

import Image from "next/image"
import { useState } from "react"
import { mapas } from "@/app/data/mapas"

type MapKey = "genewins" | "polegene"

export default function Maps() {
  const [mapaAtual, setMapaAtual] = useState<MapKey>("genewins")
  const mapa = mapas[mapaAtual]

  return (
    <main className="page-container">
      <span className="eyebrow">Atlas</span>
      <h1 className="page-heading">Mapas do mundo conhecido</h1>
      <p className="page-intro">
        Atravesse fronteiras, descubra novos territórios e conheça os reinos
        que moldam a jornada.
      </p>

      <div className="maps-layout">
        <div className="map-frame" aria-label={mapa.titulo}>
          <Image
            key={mapaAtual}
            className="map-image"
            src={mapa.imagem}
            alt={mapa.titulo}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 900px) 90vw, 65vw"
            priority
          />
        </div>
        <section className="map-info" aria-live="polite">
          <div className="map-tabs" role="group" aria-label="Escolha um mapa">
            {(Object.keys(mapas) as MapKey[]).map((mapKey) => (
              <button
                key={mapKey}
                type="button"
                className="map-tab"
                aria-pressed={mapaAtual === mapKey}
                onClick={() => setMapaAtual(mapKey)}
              >
                {mapas[mapKey].titulo.replace("Mapa ", "")}
              </button>
            ))}
          </div>
          <h2>{mapa.titulo}</h2>
          <p>{mapa.descricao}</p>
          <h3 className="eyebrow map-region-heading">
            Reinos desta região
          </h3>
          <ul className="kingdom-list">
            {mapa.reinos.map((reino) => (
              <li key={reino}>{reino}</li>
            ))}
          </ul>
        </section>
      </div>
    </main>
  )
}
