"use client"

import { useState } from "react"
import { Navbar } from "@/components/navbar"
import { AnimeCard } from "@/components/anime-card"
import { MOCK_ANIME } from "@/lib/data"
import { Search, SlidersHorizontal, TrendingUp, Sparkles, Star, Zap } from "lucide-react"

const GENRES = ["All", "Action", "Fantasy", "Romance", "Comedy", "Horror", "Sports", "Sci-Fi", "Slice of Life", "Historical", "Supernatural", "Drama"]
const SEASONS = ["All", "Winter 2024", "Spring 2024", "Summer 2024", "Fall 2023", "Winter 2023"]
const SORT_OPTIONS = ["Popularity", "Rating", "Newest", "Oldest", "Title A-Z"]

const SECTIONS = [
  {
    id: "trending",
    label: "Trending This Season",
    icon: TrendingUp,
    color: "text-primary",
    anime: MOCK_ANIME.slice(0, 4),
  },
  {
    id: "toprated",
    label: "Top Rated of All Time",
    icon: Star,
    color: "text-brand-gold",
    anime: [...MOCK_ANIME].sort((a, b) => b.rating - a.rating).slice(0, 4),
  },
  {
    id: "new",
    label: "New & Upcoming",
    icon: Zap,
    color: "text-brand-cyan",
    anime: MOCK_ANIME.slice(2, 6),
  },
  {
    id: "recommended",
    label: "Because You Watched Frieren",
    icon: Sparkles,
    color: "text-accent",
    anime: [MOCK_ANIME[6], MOCK_ANIME[4], MOCK_ANIME[3], MOCK_ANIME[1]],
  },
]

export default function DiscoverPage() {
  const [activeGenre, setActiveGenre] = useState("All")
  const [activeSeason, setActiveSeason] = useState("All")
  const [sortBy, setSortBy] = useState("Popularity")
  const [query, setQuery] = useState("")
  const [showFilters, setShowFilters] = useState(false)
  const [viewMode, setViewMode] = useState<"sections" | "grid">("sections")

  const filtered = MOCK_ANIME.filter((a) => {
    const matchesQuery = query === "" || a.title.toLowerCase().includes(query.toLowerCase())
    const matchesGenre = activeGenre === "All" || a.genre.includes(activeGenre)
    return matchesQuery && matchesGenre
  })

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="max-w-7xl mx-auto px-4 pt-20 pb-24 md:pb-8">

        {/* Page header */}
        <div className="mb-6">
          <h1 className="font-display font-bold text-2xl md:text-3xl text-foreground mb-1">
            Discover Anime
          </h1>
          <p className="text-muted-foreground text-sm">
            Find your next obsession. Browse {MOCK_ANIME.length}+ titles curated for you.
          </p>
        </div>

        {/* Search + filter bar */}
        <div className="flex items-center gap-3 mb-5">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
            <input
              type="text"
              placeholder="Search by title, studio, genre..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full bg-card border border-border rounded-xl pl-9 pr-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
            />
          </div>
          <button
            onClick={() => setShowFilters(!showFilters)}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium border transition-all ${showFilters ? "bg-primary/10 text-primary border-primary/30" : "bg-card text-muted-foreground border-border hover:text-foreground"}`}
          >
            <SlidersHorizontal className="w-4 h-4" />
            <span className="hidden sm:inline">Filters</span>
          </button>
          <div className="flex items-center gap-1 bg-card border border-border rounded-xl p-1">
            <button
              onClick={() => setViewMode("sections")}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${viewMode === "sections" ? "bg-secondary text-foreground" : "text-muted-foreground hover:text-foreground"}`}
            >
              Sections
            </button>
            <button
              onClick={() => setViewMode("grid")}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${viewMode === "grid" ? "bg-secondary text-foreground" : "text-muted-foreground hover:text-foreground"}`}
            >
              Grid
            </button>
          </div>
        </div>

        {/* Expanded filters */}
        {showFilters && (
          <div className="bg-card border border-border rounded-xl p-4 mb-5 flex flex-wrap gap-5">
            <div>
              <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-2">Genre</p>
              <div className="flex flex-wrap gap-1.5">
                {GENRES.map((g) => (
                  <button
                    key={g}
                    onClick={() => setActiveGenre(g)}
                    className={`px-3 py-1 rounded-full text-xs font-medium transition-all ${activeGenre === g ? "bg-primary text-primary-foreground" : "bg-secondary text-muted-foreground hover:text-foreground"}`}
                  >
                    {g}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-2">Season</p>
              <div className="flex flex-wrap gap-1.5">
                {SEASONS.map((s) => (
                  <button
                    key={s}
                    onClick={() => setActiveSeason(s)}
                    className={`px-3 py-1 rounded-full text-xs font-medium transition-all ${activeSeason === s ? "bg-primary text-primary-foreground" : "bg-secondary text-muted-foreground hover:text-foreground"}`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-2">Sort By</p>
              <div className="flex flex-wrap gap-1.5">
                {SORT_OPTIONS.map((s) => (
                  <button
                    key={s}
                    onClick={() => setSortBy(s)}
                    className={`px-3 py-1 rounded-full text-xs font-medium transition-all ${sortBy === s ? "bg-primary text-primary-foreground" : "bg-secondary text-muted-foreground hover:text-foreground"}`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Genre quick filter pills */}
        {!showFilters && (
          <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-1 mb-6">
            {GENRES.map((g) => (
              <button
                key={g}
                onClick={() => setActiveGenre(g)}
                className={`shrink-0 px-4 py-1.5 rounded-full text-xs font-medium transition-all ${activeGenre === g ? "bg-primary text-primary-foreground" : "bg-secondary text-muted-foreground hover:text-foreground border border-border"}`}
              >
                {g}
              </button>
            ))}
          </div>
        )}

        {/* Search results or sections */}
        {query || activeGenre !== "All" ? (
          <div>
            <p className="text-sm text-muted-foreground mb-4">
              {filtered.length} result{filtered.length !== 1 ? "s" : ""} for {query ? `"${query}"` : activeGenre}
            </p>
            {filtered.length === 0 ? (
              <div className="text-center py-20">
                <p className="text-muted-foreground text-sm">No anime found matching your search.</p>
                <button onClick={() => { setQuery(""); setActiveGenre("All") }} className="mt-3 text-primary text-sm hover:underline">
                  Clear filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
                {filtered.map((anime) => (
                  <AnimeCard key={anime.id} anime={anime} />
                ))}
              </div>
            )}
          </div>
        ) : viewMode === "sections" ? (
          <div className="flex flex-col gap-10">
            {SECTIONS.map(({ id, label, icon: Icon, color, anime }) => (
              <section key={id}>
                <div className="flex items-center justify-between mb-4">
                  <h2 className={`font-display font-semibold text-base flex items-center gap-2 ${color}`}>
                    <Icon className="w-4 h-4" />
                    <span className="text-foreground">{label}</span>
                  </h2>
                  <button className="text-xs text-primary hover:text-primary/80 transition-colors font-medium">
                    See all
                  </button>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                  {anime.map((a) => (
                    <AnimeCard key={a.id} anime={a} size="lg" />
                  ))}
                </div>
              </section>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
            {MOCK_ANIME.map((anime) => (
              <AnimeCard key={anime.id} anime={anime} />
            ))}
          </div>
        )}
      </main>
    </div>
  )
}
