import Link from "next/link"
import { TrendingUp, Star } from "lucide-react"
import { MOCK_USERS, MOCK_ANIME } from "@/lib/data"

const TRENDING = MOCK_ANIME.slice(0, 5).sort((a, b) => b.popularity - a.popularity)
const FRIENDS = MOCK_USERS.filter((u) => u.id !== "me")

export function FriendsSidebar() {
  return (
    <aside className="w-64 shrink-0 flex flex-col gap-6">
      {/* Friends watching now */}
      <section>
        <h2 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-3 px-1">
          Friends Active
        </h2>
        <div className="flex flex-col gap-1">
          {FRIENDS.map((friend) => (
            <Link
              key={friend.id}
              href="/profile"
              className="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-secondary transition-colors group"
            >
              <div className="relative">
                <img
                  src={friend.avatar}
                  alt={friend.name}
                  className="w-9 h-9 rounded-full object-cover border border-border"
                />
                <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-brand-cyan border-2 border-card" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium text-foreground group-hover:text-primary transition-colors truncate leading-tight">
                  {friend.name}
                </p>
                <p className="text-[11px] text-muted-foreground truncate">
                  {friend.animeCount} anime
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Trending this season */}
      <section>
        <h2 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-3 px-1 flex items-center gap-2">
          <TrendingUp className="w-3.5 h-3.5" />
          Trending Now
        </h2>
        <div className="flex flex-col gap-2">
          {TRENDING.map((anime, i) => (
            <Link
              key={anime.id}
              href={`/anime/${anime.id}`}
              className="flex items-center gap-3 px-3 py-2 rounded-xl hover:bg-secondary transition-colors group"
            >
              <span className={`text-sm font-bold w-4 shrink-0 ${i === 0 ? "text-brand-gold" : "text-muted-foreground"}`}>
                {i + 1}
              </span>
              <img
                src={anime.coverImage}
                alt={anime.title}
                className="w-8 h-10 rounded-md object-cover border border-border shrink-0"
              />
              <div className="min-w-0 flex-1">
                <p className="text-xs font-medium text-foreground group-hover:text-primary transition-colors line-clamp-2 leading-tight">
                  {anime.title}
                </p>
                <div className="flex items-center gap-1 mt-0.5">
                  <Star className="w-3 h-3 text-brand-gold fill-current" />
                  <span className="text-[10px] text-muted-foreground">{anime.rating}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Suggested to follow */}
      <section>
        <h2 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-3 px-1">
          Suggested
        </h2>
        <div className="flex flex-col gap-2">
          {FRIENDS.slice(0, 2).map((user) => (
            <div key={user.id} className="flex items-center gap-3 px-3 py-2.5 rounded-xl bg-secondary/50">
              <img
                src={user.avatar}
                alt={user.name}
                className="w-9 h-9 rounded-full object-cover border border-border shrink-0"
              />
              <div className="min-w-0 flex-1">
                <p className="text-xs font-medium text-foreground truncate">{user.name}</p>
                <p className="text-[10px] text-muted-foreground">{user.followersCount.toLocaleString()} followers</p>
              </div>
              <button className="text-[11px] font-semibold text-primary hover:text-primary/80 transition-colors shrink-0">
                Follow
              </button>
            </div>
          ))}
        </div>
      </section>
    </aside>
  )
}
