"use client"

import { useState } from "react"
import { notFound } from "next/navigation"
import Link from "next/link"
import { Navbar } from "@/components/navbar"
import { AnimeCard } from "@/components/anime-card"
import { MOCK_ANIME, MOCK_ACTIVITY, STATUS_CONFIG } from "@/lib/data"
import type { WatchStatus } from "@/lib/data"
import { Star, BookOpen, Share2, Heart, ChevronDown, Users, Tv, CheckCircle, Plus, Bookmark } from "lucide-react"
import { use } from "react"

const STATUS_OPTIONS: { value: WatchStatus; label: string }[] = [
  { value: "watching", label: "Currently Watching" },
  { value: "completed", label: "Completed" },
  { value: "plan_to_watch", label: "Plan to Watch" },
  { value: "on_hold", label: "On Hold" },
  { value: "dropped", label: "Dropped" },
]

export default function AnimeDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const anime = MOCK_ANIME.find((a) => a.id === id)
  if (!anime) notFound()

  const related = MOCK_ANIME.filter((a) => a.id !== id && a.genre.some((g) => anime.genre.includes(g))).slice(0, 4)
  const animeActivity = MOCK_ACTIVITY.filter((p) => p.anime.id === id)

  const [userStatus, setUserStatus] = useState<WatchStatus | null>(null)
  const [userRating, setUserRating] = useState<number | null>(null)
  const [statusOpen, setStatusOpen] = useState(false)
  const [liked, setLiked] = useState(false)
  const [episode, setEpisode] = useState(1)
  const [tab, setTab] = useState<"overview" | "friends" | "related">("overview")

  const config = userStatus ? STATUS_CONFIG[userStatus] : null

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Banner */}
      <div className="relative w-full h-52 md:h-72 overflow-hidden">
        <img
          src={anime.bannerImage || anime.coverImage}
          alt={`${anime.title} banner`}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-background/70" />
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-background/80" style={{ backgroundImage: "linear-gradient(to top, var(--background) 0%, transparent 100%)" }} />
      </div>

      <main className="max-w-6xl mx-auto px-4 pb-24 md:pb-8 -mt-20 relative z-10">
        {/* Anime hero card */}
        <div className="flex gap-5 mb-8">
          {/* Cover */}
          <div className="shrink-0">
            <img
              src={anime.coverImage}
              alt={anime.title}
              className="w-28 h-40 md:w-40 md:h-56 rounded-2xl object-cover border-2 border-border shadow-2xl"
            />
          </div>

          {/* Info */}
          <div className="flex-1 min-w-0 pt-16 md:pt-20">
            <div className="flex flex-wrap gap-1.5 mb-2">
              {anime.genre.map((g) => (
                <span key={g} className="text-[10px] px-2 py-0.5 rounded-full bg-secondary text-muted-foreground font-medium">
                  {g}
                </span>
              ))}
            </div>
            <h1 className="font-display font-bold text-xl md:text-3xl text-foreground leading-tight text-pretty mb-1">
              {anime.title}
            </h1>
            <p className="text-sm text-muted-foreground mb-3">
              {anime.studio} · {anime.season} {anime.year} · {anime.episodes} episodes
            </p>

            {/* Stats row */}
            <div className="flex items-center gap-4 mb-4 flex-wrap">
              <div className="flex items-center gap-1.5">
                <Star className="w-4 h-4 text-brand-gold fill-current" />
                <span className="font-bold text-foreground text-sm">{anime.rating}</span>
                <span className="text-muted-foreground text-xs">/ 10</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Users className="w-4 h-4 text-muted-foreground" />
                <span className="text-sm text-muted-foreground">{anime.popularity}% popularity</span>
              </div>
              <div className={`flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium ${anime.status === "airing" ? "bg-brand-cyan/15 text-brand-cyan" : "bg-secondary text-muted-foreground"}`}>
                {anime.status === "airing" ? (
                  <><span className="w-1.5 h-1.5 rounded-full bg-brand-cyan animate-pulse" /> Airing</>
                ) : anime.status === "finished" ? "Finished" : "Upcoming"}
              </div>
            </div>

            {/* Action buttons */}
            <div className="flex flex-wrap gap-2 items-center">
              {/* Status dropdown */}
              <div className="relative">
                <button
                  onClick={() => setStatusOpen(!statusOpen)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold border transition-all ${
                    config
                      ? `${config.bg} ${config.color} border-transparent`
                      : "bg-primary text-primary-foreground border-transparent hover:bg-primary/90"
                  }`}
                >
                  <BookOpen className="w-4 h-4" />
                  {userStatus ? STATUS_CONFIG[userStatus].label : "Add to List"}
                  <ChevronDown className="w-3 h-3" />
                </button>
                {statusOpen && (
                  <div className="absolute top-full mt-1 left-0 bg-popover border border-border rounded-xl overflow-hidden shadow-xl z-20 min-w-48">
                    {STATUS_OPTIONS.map(({ value, label }) => (
                      <button
                        key={value}
                        onClick={() => { setUserStatus(value); setStatusOpen(false) }}
                        className={`w-full text-left px-4 py-2.5 text-sm hover:bg-secondary transition-colors flex items-center gap-2 ${userStatus === value ? "text-primary" : "text-foreground"}`}
                      >
                        {userStatus === value && <CheckCircle className="w-3.5 h-3.5" />}
                        {label}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <button
                onClick={() => setLiked(!liked)}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold border transition-all ${liked ? "bg-primary/15 text-primary border-primary/30" : "bg-secondary text-muted-foreground border-border hover:text-foreground"}`}
              >
                <Heart className={`w-4 h-4 ${liked ? "fill-current" : ""}`} />
                Favorite
              </button>

              <button className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold bg-secondary text-muted-foreground border border-border hover:text-foreground transition-all">
                <Share2 className="w-4 h-4" />
                Share
              </button>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex items-center gap-1 border-b border-border mb-6">
          {(["overview", "friends", "related"] as const).map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`px-4 py-2.5 text-sm font-medium capitalize transition-colors border-b-2 -mb-px ${
                tab === t ? "text-primary border-primary" : "text-muted-foreground border-transparent hover:text-foreground"
              }`}
            >
              {t === "friends" ? "Friends Activity" : t === "related" ? "Related" : "Overview"}
            </button>
          ))}
        </div>

        {/* Tab content */}
        {tab === "overview" && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <h2 className="font-display font-semibold text-sm text-muted-foreground uppercase tracking-wide mb-2">Synopsis</h2>
              <p className="text-foreground leading-relaxed text-sm">{anime.synopsis}</p>

              {/* Episode tracker */}
              {userStatus === "watching" && (
                <div className="mt-6 bg-card border border-border rounded-xl p-5">
                  <h3 className="font-display font-semibold text-sm text-foreground mb-3">
                    <Tv className="inline w-4 h-4 mr-2 text-brand-cyan" />
                    Episode Progress
                  </h3>
                  <div className="flex items-center gap-4 mb-3">
                    <button
                      onClick={() => setEpisode(Math.max(1, episode - 1))}
                      className="w-8 h-8 rounded-lg bg-secondary text-foreground font-bold flex items-center justify-center hover:bg-secondary/70 transition-colors"
                    >
                      -
                    </button>
                    <div className="flex-1">
                      <div className="flex justify-between text-xs text-muted-foreground mb-1">
                        <span>Episode {episode}</span>
                        <span>/ {anime.episodes}</span>
                      </div>
                      <div className="h-2 bg-secondary rounded-full overflow-hidden">
                        <div
                          className="h-full bg-brand-cyan rounded-full transition-all"
                          style={{ width: `${(episode / anime.episodes) * 100}%` }}
                        />
                      </div>
                    </div>
                    <button
                      onClick={() => setEpisode(Math.min(anime.episodes, episode + 1))}
                      className="w-8 h-8 rounded-lg bg-secondary text-foreground font-bold flex items-center justify-center hover:bg-secondary/70 transition-colors"
                    >
                      +
                    </button>
                  </div>
                  <button className="w-full bg-primary text-primary-foreground py-2 rounded-lg text-sm font-semibold hover:bg-primary/90 transition-colors">
                    Post Progress to Feed
                  </button>
                </div>
              )}

              {/* User rating */}
              <div className="mt-6">
                <h3 className="font-display font-semibold text-sm text-muted-foreground uppercase tracking-wide mb-3">Your Rating</h3>
                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => (
                    <button
                      key={n}
                      onClick={() => setUserRating(n)}
                      className={`w-9 h-9 rounded-lg text-sm font-bold transition-all ${
                        userRating !== null && n <= userRating
                          ? "bg-brand-gold/20 text-brand-gold"
                          : "bg-secondary text-muted-foreground hover:bg-brand-gold/10 hover:text-brand-gold"
                      }`}
                    >
                      {n}
                    </button>
                  ))}
                </div>
                {userRating && (
                  <p className="text-xs text-muted-foreground mt-2">
                    You rated this <strong className="text-brand-gold">{userRating}/10</strong>
                  </p>
                )}
              </div>
            </div>

            {/* Info sidebar */}
            <div className="flex flex-col gap-4">
              <div className="bg-card border border-border rounded-xl p-5">
                <h3 className="font-display font-semibold text-sm text-muted-foreground uppercase tracking-wide mb-4">Details</h3>
                <dl className="flex flex-col gap-3 text-sm">
                  {[
                    { label: "Studio", value: anime.studio },
                    { label: "Season", value: `${anime.season} ${anime.year}` },
                    { label: "Episodes", value: anime.episodes },
                    { label: "Status", value: anime.status === "airing" ? "Currently Airing" : anime.status === "finished" ? "Finished Airing" : "Upcoming" },
                  ].map(({ label, value }) => (
                    <div key={label} className="flex justify-between">
                      <dt className="text-muted-foreground">{label}</dt>
                      <dd className="text-foreground font-medium text-right">{value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        )}

        {tab === "friends" && (
          <div className="flex flex-col gap-4">
            {animeActivity.length === 0 ? (
              <div className="text-center py-16">
                <Users className="w-10 h-10 text-muted-foreground mx-auto mb-3" />
                <p className="text-muted-foreground text-sm">None of your friends are talking about this anime yet.</p>
                <button className="mt-3 bg-primary text-primary-foreground px-4 py-2 rounded-lg text-sm font-semibold hover:bg-primary/90 transition-colors">
                  Be the first to brag
                </button>
              </div>
            ) : (
              animeActivity.map((post) => (
                <div key={post.id} className="bg-card border border-border rounded-xl p-4">
                  <div className="flex items-center gap-3 mb-3">
                    <img src={post.user.avatar} alt={post.user.name} className="w-9 h-9 rounded-full border border-border" />
                    <div>
                      <p className="text-sm font-semibold text-foreground">{post.user.name}</p>
                      <p className="text-xs text-muted-foreground">{post.timestamp}</p>
                    </div>
                    <div className={`ml-auto flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${STATUS_CONFIG[post.status].bg} ${STATUS_CONFIG[post.status].color}`}>
                      {STATUS_CONFIG[post.status].label}
                    </div>
                  </div>
                  {post.comment && <p className="text-sm text-foreground leading-relaxed">{post.comment}</p>}
                </div>
              ))
            )}
          </div>
        )}

        {tab === "related" && (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {related.map((a) => (
              <AnimeCard key={a.id} anime={a} size="lg" />
            ))}
          </div>
        )}
      </main>
    </div>
  )
}
