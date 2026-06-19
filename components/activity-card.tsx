"use client"

import { useState } from "react"
import Link from "next/link"
import { Heart, MessageCircle, Share2, Star, Tv, CheckCircle, Plus, Bookmark } from "lucide-react"
import type { ActivityPost, WatchStatus } from "@/lib/data"
import { STATUS_CONFIG } from "@/lib/data"

const STATUS_ICONS: Record<WatchStatus, typeof Tv> = {
  watching: Tv,
  completed: CheckCircle,
  plan_to_watch: Plus,
  dropped: Star,
  on_hold: Bookmark,
}

interface ActivityCardProps {
  post: ActivityPost
}

export function ActivityCard({ post }: ActivityCardProps) {
  const [liked, setLiked] = useState(post.liked ?? false)
  const [likeCount, setLikeCount] = useState(post.likes)
  const config = STATUS_CONFIG[post.status]
  const StatusIcon = STATUS_ICONS[post.status]

  function toggleLike() {
    if (liked) {
      setLiked(false)
      setLikeCount((c) => c - 1)
    } else {
      setLiked(true)
      setLikeCount((c) => c + 1)
    }
  }

  return (
    <article className="bg-card border border-border rounded-xl overflow-hidden hover:border-border/80 transition-colors">
      {/* User row */}
      <div className="flex items-center gap-3 p-4 pb-3">
        <Link href="/profile">
          <img
            src={post.user.avatar}
            alt={post.user.name}
            className="w-10 h-10 rounded-full object-cover border border-border"
          />
        </Link>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <Link href="/profile" className="font-semibold text-sm text-foreground hover:text-primary transition-colors truncate">
              {post.user.name}
            </Link>
            <span className="text-muted-foreground text-xs">@{post.user.username}</span>
          </div>
          <p className="text-xs text-muted-foreground">{post.timestamp}</p>
        </div>
        {/* Status badge */}
        <div className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium shrink-0 ${config.bg} ${config.color}`}>
          <StatusIcon className="w-3 h-3" />
          {config.label}
          {post.episode && <span className="opacity-70">· Ep {post.episode}</span>}
        </div>
      </div>

      {/* Anime info row */}
      <Link href={`/anime/${post.anime.id}`} className="flex items-center gap-3 px-4 pb-3 group">
        <img
          src={post.anime.coverImage}
          alt={post.anime.title}
          className="w-12 h-16 rounded-lg object-cover border border-border shrink-0 group-hover:border-primary/50 transition-colors"
        />
        <div className="flex-1 min-w-0">
          <h3 className="font-display font-semibold text-sm text-foreground group-hover:text-primary transition-colors leading-tight line-clamp-2 text-pretty">
            {post.anime.title}
          </h3>
          <div className="flex items-center gap-2 mt-1 flex-wrap">
            <span className="text-xs text-muted-foreground">{post.anime.studio}</span>
            <span className="text-xs text-muted-foreground">·</span>
            <span className="text-xs text-muted-foreground">{post.anime.year}</span>
            {post.rating && (
              <>
                <span className="text-xs text-muted-foreground">·</span>
                <span className="flex items-center gap-0.5 text-xs text-brand-gold">
                  <Star className="w-3 h-3 fill-current" />
                  {post.rating}/10
                </span>
              </>
            )}
          </div>
          <div className="flex flex-wrap gap-1 mt-1.5">
            {post.anime.genre.slice(0, 3).map((g) => (
              <span key={g} className="text-[10px] px-1.5 py-0.5 rounded bg-secondary text-muted-foreground">
                {g}
              </span>
            ))}
          </div>
        </div>
      </Link>

      {/* Comment */}
      {post.comment && (
        <div className="px-4 pb-3">
          <p className="text-sm text-foreground leading-relaxed">{post.comment}</p>
        </div>
      )}

      {/* Actions */}
      <div className="flex items-center gap-1 px-3 pb-3 border-t border-border pt-3">
        <button
          onClick={toggleLike}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
            liked
              ? "text-primary bg-primary/10"
              : "text-muted-foreground hover:text-primary hover:bg-primary/10"
          }`}
          aria-label={liked ? "Unlike" : "Like"}
        >
          <Heart className={`w-4 h-4 ${liked ? "fill-current" : ""}`} />
          {likeCount}
        </button>
        <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors">
          <MessageCircle className="w-4 h-4" />
          {post.comments}
        </button>
        <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-muted-foreground hover:text-accent hover:bg-accent/10 transition-colors ml-auto">
          <Share2 className="w-4 h-4" />
          Share
        </button>
      </div>
    </article>
  )
}
