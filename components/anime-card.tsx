"use client"

import { useState } from "react"
import Link from "next/link"
import { Star, Plus, Check } from "lucide-react"
import type { Anime } from "@/lib/data"

interface AnimeCardProps {
  anime: Anime
  size?: "sm" | "md" | "lg"
}

export function AnimeCard({ anime, size = "md" }: AnimeCardProps) {
  const [added, setAdded] = useState(false)

  const isLg = size === "lg"
  const isSm = size === "sm"

  return (
    <div className="group relative flex flex-col">
      <Link href={`/anime/${anime.id}`} className="block relative">
        <div className={`relative overflow-hidden rounded-xl border border-border group-hover:border-primary/50 transition-all ${isLg ? "aspect-[2/3]" : isSm ? "aspect-[2/3]" : "aspect-[2/3]"}`}>
          <img
            src={anime.coverImage}
            alt={anime.title}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
          {/* Overlay */}
          <div className="absolute inset-0 bg-background/0 group-hover:bg-background/20 transition-all duration-300" />

          {/* Rating badge */}
          <div className="absolute top-2 right-2 flex items-center gap-0.5 bg-background/80 backdrop-blur-sm px-1.5 py-0.5 rounded-md text-xs font-semibold text-brand-gold">
            <Star className="w-3 h-3 fill-current" />
            {anime.rating}
          </div>

          {/* Status pill */}
          {anime.status === "airing" && (
            <div className="absolute top-2 left-2 flex items-center gap-1 bg-brand-cyan/90 text-background px-1.5 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wide">
              <span className="w-1.5 h-1.5 rounded-full bg-background animate-pulse" />
              Airing
            </div>
          )}
        </div>
      </Link>

      {/* Info */}
      <div className="mt-2 flex-1">
        <Link href={`/anime/${anime.id}`}>
          <h3 className={`font-display font-semibold leading-tight text-foreground hover:text-primary transition-colors line-clamp-2 text-pretty ${isLg ? "text-sm" : "text-xs"}`}>
            {anime.title}
          </h3>
        </Link>
        <div className="flex items-center justify-between mt-1">
          <span className={`text-muted-foreground ${isSm ? "text-[10px]" : "text-xs"}`}>
            {anime.year} · {anime.episodes} eps
          </span>
        </div>
        {!isSm && (
          <div className="flex flex-wrap gap-1 mt-1">
            {anime.genre.slice(0, 2).map((g) => (
              <span key={g} className="text-[10px] px-1.5 py-0.5 rounded bg-secondary text-muted-foreground">
                {g}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Add button */}
      <button
        onClick={() => setAdded(!added)}
        className={`mt-2 w-full flex items-center justify-center gap-1.5 py-1.5 rounded-lg text-xs font-medium transition-all ${
          added
            ? "bg-brand-gold/15 text-brand-gold border border-brand-gold/30"
            : "bg-secondary text-muted-foreground hover:bg-primary/15 hover:text-primary border border-transparent"
        }`}
        aria-label={added ? "Remove from list" : "Add to list"}
      >
        {added ? <Check className="w-3 h-3" /> : <Plus className="w-3 h-3" />}
        {added ? "In List" : "Add to List"}
      </button>
    </div>
  )
}
