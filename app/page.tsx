import { Navbar } from "@/components/navbar"
import { ActivityCard } from "@/components/activity-card"
import { AnimeCard } from "@/components/anime-card"
import { FriendsSidebar } from "@/components/friends-sidebar"
import { MOCK_ACTIVITY, MOCK_ANIME, MY_WATCHLIST } from "@/lib/data"
import { Flame, TrendingUp, Play, Clock } from "lucide-react"
import Link from "next/link"

const CURRENTLY_WATCHING = MY_WATCHLIST.filter((e) => e.status === "watching")
const FEATURED = MOCK_ANIME[2]

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 pt-20 pb-24 md:pb-8">
        {/* Featured hero banner */}
        <section className="mb-8 relative rounded-2xl overflow-hidden border border-border h-48 md:h-64">
          <img
            src={FEATURED.bannerImage}
            alt={FEATURED.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-background/60" />
          <div className="absolute inset-0 flex items-end p-5 md:p-7">
            <div className="flex items-end gap-4">
              <img
                src={FEATURED.coverImage}
                alt={FEATURED.title}
                className="w-16 h-24 md:w-20 md:h-28 rounded-xl object-cover border-2 border-primary/60 shadow-xl shrink-0"
              />
              <div className="pb-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-primary bg-primary/20 px-2 py-0.5 rounded-full">
                    Trending #1
                  </span>
                  <span className="text-[10px] text-muted-foreground">{FEATURED.year} · {FEATURED.studio}</span>
                </div>
                <h1 className="font-display font-bold text-lg md:text-2xl text-foreground text-pretty leading-tight">
                  {FEATURED.title}
                </h1>
                <p className="text-xs text-muted-foreground mt-1 line-clamp-2 hidden md:block max-w-lg">
                  {FEATURED.synopsis}
                </p>
                <div className="flex items-center gap-2 mt-2">
                  <Link
                    href={`/anime/${FEATURED.id}`}
                    className="flex items-center gap-1.5 bg-primary text-primary-foreground px-4 py-1.5 rounded-full text-xs font-semibold hover:bg-primary/90 transition-colors"
                  >
                    <Play className="w-3 h-3 fill-current" />
                    View Anime
                  </Link>
                  <Link
                    href="/discover"
                    className="flex items-center gap-1.5 bg-secondary text-foreground px-4 py-1.5 rounded-full text-xs font-semibold hover:bg-secondary/80 transition-colors border border-border"
                  >
                    Discover More
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Currently watching — horizontal scroll */}
        {CURRENTLY_WATCHING.length > 0 && (
          <section className="mb-8">
            <div className="flex items-center justify-between mb-3">
              <h2 className="font-display font-semibold text-base text-foreground flex items-center gap-2">
                <Clock className="w-4 h-4 text-brand-cyan" />
                Continue Watching
              </h2>
              <Link href="/profile" className="text-xs text-primary hover:text-primary/80 transition-colors font-medium">
                View all
              </Link>
            </div>
            <div className="flex gap-3 overflow-x-auto scrollbar-hide pb-2">
              {CURRENTLY_WATCHING.map(({ anime, progress }) => (
                <Link
                  key={anime.id}
                  href={`/anime/${anime.id}`}
                  className="shrink-0 w-32 group"
                >
                  <div className="relative rounded-xl overflow-hidden border border-border group-hover:border-primary/50 transition-colors aspect-[2/3]">
                    <img src={anime.coverImage} alt={anime.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                    <div className="absolute bottom-0 left-0 right-0 h-1.5 bg-secondary/80">
                      <div
                        className="h-full bg-brand-cyan rounded-full"
                        style={{ width: `${(progress / anime.episodes) * 100}%` }}
                      />
                    </div>
                    <div className="absolute bottom-2.5 right-2 bg-background/80 backdrop-blur-sm px-1.5 py-0.5 rounded text-[10px] font-semibold text-foreground">
                      {progress}/{anime.episodes}
                    </div>
                  </div>
                  <p className="text-xs font-medium text-foreground mt-1.5 line-clamp-2 leading-tight text-pretty group-hover:text-primary transition-colors">
                    {anime.title}
                  </p>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* Main 2-col layout */}
        <div className="flex gap-6">
          {/* Feed */}
          <div className="flex-1 min-w-0">
            {/* Feed tabs */}
            <div className="flex items-center gap-1 mb-5 border-b border-border pb-3">
              <button className="flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium text-primary bg-primary/10 transition-colors">
                <Flame className="w-4 h-4" />
                Following
              </button>
              <button className="flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors">
                <TrendingUp className="w-4 h-4" />
                Trending
              </button>
            </div>

            {/* Post activity prompt */}
            <div className="flex items-center gap-3 bg-card border border-border rounded-xl p-4 mb-5">
              <img
                src="/placeholder.svg?height=36&width=36"
                alt="Your avatar"
                className="w-9 h-9 rounded-full border border-border shrink-0"
              />
              <button className="flex-1 bg-secondary rounded-full px-4 py-2.5 text-sm text-muted-foreground text-left hover:bg-secondary/70 transition-colors">
                What are you watching right now?
              </button>
              <button className="bg-primary text-primary-foreground px-4 py-2 rounded-full text-xs font-semibold hover:bg-primary/90 transition-colors shrink-0">
                Brag
              </button>
            </div>

            {/* Activity feed */}
            <div className="flex flex-col gap-4">
              {MOCK_ACTIVITY.map((post) => (
                <ActivityCard key={post.id} post={post} />
              ))}
            </div>
          </div>

          {/* Sidebar — hidden on mobile */}
          <div className="hidden lg:block">
            <FriendsSidebar />
          </div>
        </div>

        {/* Recommended section */}
        <section className="mt-10">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-display font-semibold text-base text-foreground flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-primary" />
              Recommended for You
            </h2>
            <Link href="/discover" className="text-xs text-primary hover:text-primary/80 transition-colors font-medium">
              Browse all
            </Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
            {MOCK_ANIME.slice(0, 6).map((anime) => (
              <AnimeCard key={anime.id} anime={anime} size="sm" />
            ))}
          </div>
        </section>
      </main>
    </div>
  )
}
