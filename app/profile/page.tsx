"use client"

import { useState } from "react"
import Link from "next/link"
import { Navbar } from "@/components/navbar"
import { MOCK_USERS, MY_WATCHLIST, MOCK_ACTIVITY, STATUS_CONFIG } from "@/lib/data"
import type { WatchStatus } from "@/lib/data"
import { Settings, Star, CheckCircle, Tv, BookOpen, Clock, TrendingUp, Edit3, Share2, BarChart2 } from "lucide-react"

const ME = MOCK_USERS.find((u) => u.id === "me")!

const STATUS_TABS: { value: WatchStatus | "all"; label: string; icon: typeof Tv }[] = [
  { value: "all", label: "All", icon: BookOpen },
  { value: "watching", label: "Watching", icon: Tv },
  { value: "completed", label: "Completed", icon: CheckCircle },
  { value: "plan_to_watch", label: "Planning", icon: Clock },
]

const STATS = [
  { label: "Total Anime", value: ME.animeCount, icon: BookOpen, color: "text-foreground" },
  { label: "Completed", value: MY_WATCHLIST.filter((e) => e.status === "completed").length, icon: CheckCircle, color: "text-brand-gold" },
  { label: "Watching", value: MY_WATCHLIST.filter((e) => e.status === "watching").length, icon: Tv, color: "text-brand-cyan" },
  { label: "Avg Score", value: "9.2", icon: Star, color: "text-primary" },
]

export default function ProfilePage() {
  const [activeTab, setActiveTab] = useState<WatchStatus | "all">("all")
  const [profileTab, setProfileTab] = useState<"list" | "activity" | "stats">("list")

  const filtered =
    activeTab === "all"
      ? MY_WATCHLIST
      : MY_WATCHLIST.filter((e) => e.status === activeTab)

  const myActivity = MOCK_ACTIVITY.filter((_, i) => i < 3)

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Cover image */}
      <div className="relative h-36 md:h-48 w-full overflow-hidden mt-14">
        <img
          src={ME.coverImage}
          alt="Profile cover"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0" style={{ backgroundImage: "linear-gradient(to bottom, transparent 50%, var(--background) 100%)" }} />
      </div>

      <main className="max-w-5xl mx-auto px-4 pb-24 md:pb-8">
        {/* Profile header */}
        <div className="flex items-end gap-4 -mt-12 mb-6 relative z-10">
          <div className="relative">
            <img
              src={ME.avatar}
              alt={ME.name}
              className="w-20 h-20 md:w-24 md:h-24 rounded-2xl border-4 border-background object-cover shadow-xl"
            />
            <div className="absolute bottom-1 right-1 w-3.5 h-3.5 rounded-full bg-brand-cyan border-2 border-background" />
          </div>
          <div className="flex-1 min-w-0 mb-1">
            <h1 className="font-display font-bold text-xl md:text-2xl text-foreground leading-tight">
              {ME.name}
            </h1>
            <p className="text-muted-foreground text-sm">@{ME.username}</p>
          </div>
          <div className="flex items-center gap-2 mb-1 shrink-0">
            <button className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-secondary text-muted-foreground text-xs font-medium border border-border hover:text-foreground transition-colors">
              <Share2 className="w-3.5 h-3.5" />
              Share
            </button>
            <button className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-secondary text-muted-foreground text-xs font-medium border border-border hover:text-foreground transition-colors">
              <Edit3 className="w-3.5 h-3.5" />
              Edit
            </button>
            <button className="w-9 h-9 rounded-xl bg-secondary text-muted-foreground border border-border flex items-center justify-center hover:text-foreground transition-colors">
              <Settings className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Bio + follower stats */}
        <div className="flex flex-col md:flex-row md:items-center gap-4 mb-6">
          <p className="text-sm text-muted-foreground leading-relaxed flex-1">{ME.bio}</p>
          <div className="flex items-center gap-5 shrink-0">
            {[
              { label: "Followers", value: ME.followersCount.toLocaleString() },
              { label: "Following", value: ME.followingCount.toLocaleString() },
              { label: "Anime", value: ME.animeCount.toLocaleString() },
            ].map(({ label, value }) => (
              <div key={label} className="text-center">
                <p className="font-display font-bold text-lg text-foreground">{value}</p>
                <p className="text-xs text-muted-foreground">{label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Quick stats cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
          {STATS.map(({ label, value, icon: Icon, color }) => (
            <div key={label} className="bg-card border border-border rounded-xl p-4 flex items-center gap-3">
              <Icon className={`w-5 h-5 ${color} shrink-0`} />
              <div>
                <p className="font-display font-bold text-lg text-foreground leading-tight">{value}</p>
                <p className="text-[11px] text-muted-foreground">{label}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Profile tabs */}
        <div className="flex items-center gap-1 border-b border-border mb-5">
          {(["list", "activity", "stats"] as const).map((t) => (
            <button
              key={t}
              onClick={() => setProfileTab(t)}
              className={`px-4 py-2.5 text-sm font-medium capitalize transition-colors border-b-2 -mb-px ${
                profileTab === t ? "text-primary border-primary" : "text-muted-foreground border-transparent hover:text-foreground"
              }`}
            >
              {t === "list" ? "Anime List" : t === "activity" ? "Activity" : "Stats"}
            </button>
          ))}
        </div>

        {/* Anime List */}
        {profileTab === "list" && (
          <div>
            {/* Status filter tabs */}
            <div className="flex gap-2 mb-5 overflow-x-auto scrollbar-hide pb-1">
              {STATUS_TABS.map(({ value, label, icon: Icon }) => {
                const count = value === "all" ? MY_WATCHLIST.length : MY_WATCHLIST.filter((e) => e.status === value).length
                return (
                  <button
                    key={value}
                    onClick={() => setActiveTab(value)}
                    className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-medium shrink-0 transition-all ${
                      activeTab === value ? "bg-primary/10 text-primary border border-primary/30" : "bg-secondary text-muted-foreground border border-border hover:text-foreground"
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    {label}
                    <span className={`px-1.5 py-0.5 rounded-full text-[10px] font-bold ${activeTab === value ? "bg-primary/20 text-primary" : "bg-muted text-muted-foreground"}`}>
                      {count}
                    </span>
                  </button>
                )
              })}
            </div>

            {/* Watchlist grid */}
            <div className="grid grid-cols-1 gap-2">
              {filtered.map(({ anime, status, progress, userRating }) => {
                const cfg = STATUS_CONFIG[status]
                return (
                  <Link
                    key={anime.id}
                    href={`/anime/${anime.id}`}
                    className="flex items-center gap-4 bg-card border border-border rounded-xl p-3 hover:border-primary/30 transition-colors group"
                  >
                    <img
                      src={anime.coverImage}
                      alt={anime.title}
                      className="w-12 h-16 rounded-lg object-cover border border-border shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-sm text-foreground group-hover:text-primary transition-colors line-clamp-1 text-pretty">
                        {anime.title}
                      </h3>
                      <p className="text-xs text-muted-foreground mt-0.5">{anime.studio} · {anime.year}</p>
                      {status === "watching" && (
                        <div className="flex items-center gap-2 mt-1.5">
                          <div className="flex-1 h-1 bg-secondary rounded-full overflow-hidden">
                            <div
                              className="h-full bg-brand-cyan rounded-full"
                              style={{ width: `${(progress / anime.episodes) * 100}%` }}
                            />
                          </div>
                          <span className="text-[10px] text-muted-foreground shrink-0">{progress}/{anime.episodes}</span>
                        </div>
                      )}
                    </div>
                    <div className="flex flex-col items-end gap-2 shrink-0">
                      <div className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${cfg.bg} ${cfg.color}`}>
                        {cfg.label}
                      </div>
                      {userRating && (
                        <div className="flex items-center gap-1 text-xs font-bold text-brand-gold">
                          <Star className="w-3 h-3 fill-current" />
                          {userRating}
                        </div>
                      )}
                    </div>
                  </Link>
                )
              })}
            </div>
          </div>
        )}

        {/* Activity tab */}
        {profileTab === "activity" && (
          <div className="flex flex-col gap-4">
            {myActivity.map((post) => (
              <div key={post.id} className="bg-card border border-border rounded-xl p-4">
                <div className="flex items-center justify-between mb-2">
                  <Link href={`/anime/${post.anime.id}`} className="font-display font-semibold text-sm text-foreground hover:text-primary transition-colors">
                    {post.anime.title}
                  </Link>
                  <span className="text-xs text-muted-foreground">{post.timestamp}</span>
                </div>
                <div className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium mb-2 ${STATUS_CONFIG[post.status].bg} ${STATUS_CONFIG[post.status].color}`}>
                  {STATUS_CONFIG[post.status].label}
                  {post.episode && <span>· Ep {post.episode}</span>}
                </div>
                {post.comment && (
                  <p className="text-sm text-foreground leading-relaxed">{post.comment}</p>
                )}
                <div className="flex items-center gap-3 mt-3 text-xs text-muted-foreground">
                  <span>{post.likes} likes</span>
                  <span>{post.comments} comments</span>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Stats tab */}
        {profileTab === "stats" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Genre breakdown */}
            <div className="bg-card border border-border rounded-xl p-5">
              <h3 className="font-display font-semibold text-sm text-foreground flex items-center gap-2 mb-4">
                <BarChart2 className="w-4 h-4 text-primary" />
                Top Genres
              </h3>
              {[
                { genre: "Action", count: 42, pct: 85 },
                { genre: "Fantasy", count: 38, pct: 76 },
                { genre: "Dark Fantasy", count: 29, pct: 58 },
                { genre: "Adventure", count: 25, pct: 50 },
                { genre: "Comedy", count: 18, pct: 36 },
              ].map(({ genre, count, pct }) => (
                <div key={genre} className="mb-3">
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-foreground font-medium">{genre}</span>
                    <span className="text-muted-foreground">{count} anime</span>
                  </div>
                  <div className="h-2 bg-secondary rounded-full overflow-hidden">
                    <div className="h-full bg-primary rounded-full transition-all" style={{ width: `${pct}%` }} />
                  </div>
                </div>
              ))}
            </div>

            {/* Watch time stats */}
            <div className="bg-card border border-border rounded-xl p-5">
              <h3 className="font-display font-semibold text-sm text-foreground flex items-center gap-2 mb-4">
                <TrendingUp className="w-4 h-4 text-brand-cyan" />
                Watch Stats
              </h3>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { label: "Days Watched", value: "47.3" },
                  { label: "Episodes Watched", value: "3,421" },
                  { label: "Mean Score", value: "8.4 / 10" },
                  { label: "This Month", value: "12 eps" },
                  { label: "Rewatched", value: "7 anime" },
                  { label: "Dropped", value: "3 anime" },
                ].map(({ label, value }) => (
                  <div key={label} className="bg-secondary/50 rounded-xl p-3">
                    <p className="font-display font-bold text-lg text-foreground">{value}</p>
                    <p className="text-[11px] text-muted-foreground">{label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  )
}
