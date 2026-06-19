export type WatchStatus = "watching" | "completed" | "plan_to_watch" | "dropped" | "on_hold"

export interface Anime {
  id: string
  title: string
  coverImage: string
  bannerImage?: string
  genre: string[]
  episodes: number
  year: number
  season: string
  rating: number
  synopsis: string
  studio: string
  status: "airing" | "finished" | "upcoming"
  popularity: number
}

export interface User {
  id: string
  name: string
  username: string
  avatar: string
  coverImage: string
  bio: string
  followersCount: number
  followingCount: number
  animeCount: number
}

export interface ActivityPost {
  id: string
  user: User
  anime: Anime
  status: WatchStatus
  episode?: number
  rating?: number
  comment?: string
  timestamp: string
  likes: number
  comments: number
  liked?: boolean
}

export interface WatchlistEntry {
  anime: Anime
  status: WatchStatus
  progress: number
  userRating?: number
}

export const MOCK_USERS: User[] = [
  {
    id: "1",
    name: "Yuki Tanaka",
    username: "yukiwatch",
    avatar: "/placeholder.svg?height=40&width=40",
    coverImage: "/placeholder.svg?height=200&width=800",
    bio: "I live for mecha and isekai. Currently crying over every Ufotable production.",
    followersCount: 1204,
    followingCount: 342,
    animeCount: 312,
  },
  {
    id: "2",
    name: "Ren Mori",
    username: "renmori_",
    avatar: "/placeholder.svg?height=40&width=40",
    coverImage: "/placeholder.svg?height=200&width=800",
    bio: "Shonen supremacist. Manga > anime but I watch anyway.",
    followersCount: 887,
    followingCount: 215,
    animeCount: 189,
  },
  {
    id: "3",
    name: "Saki Hoshino",
    username: "sakichan",
    avatar: "/placeholder.svg?height=40&width=40",
    coverImage: "/placeholder.svg?height=200&width=800",
    bio: "Slice of life is my comfort zone. Also hopelessly addicted to sports anime.",
    followersCount: 2340,
    followingCount: 500,
    animeCount: 421,
  },
  {
    id: "4",
    name: "Kenji Abe",
    username: "kenjidubs",
    avatar: "/placeholder.svg?height=40&width=40",
    coverImage: "/placeholder.svg?height=200&width=800",
    bio: "Dub defender. Yes I said it.",
    followersCount: 432,
    followingCount: 178,
    animeCount: 140,
  },
  {
    id: "me",
    name: "Haruto Kida",
    username: "harutokida",
    avatar: "/placeholder.svg?height=40&width=40",
    coverImage: "/placeholder.svg?height=200&width=800",
    bio: "Dark fantasy enjoyer. My MAL is a work of art.",
    followersCount: 741,
    followingCount: 289,
    animeCount: 263,
  },
]

export const MOCK_ANIME: Anime[] = [
  {
    id: "a1",
    title: "Demon Slayer: Hashira Training Arc",
    coverImage: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=300&h=420&fit=crop",
    bannerImage: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=1200&h=400&fit=crop",
    genre: ["Action", "Dark Fantasy", "Adventure"],
    episodes: 8,
    year: 2024,
    season: "Spring",
    rating: 9.1,
    synopsis: "The Hashira Training Arc follows Tanjiro and the other Demon Slayer Corps members as they train under each of the Hashira to prepare for the final battle against Muzan Kibutsuji.",
    studio: "Ufotable",
    status: "finished",
    popularity: 98,
  },
  {
    id: "a2",
    title: "Solo Leveling",
    coverImage: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=300&h=420&fit=crop",
    bannerImage: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=1200&h=400&fit=crop",
    genre: ["Action", "Fantasy", "Isekai"],
    episodes: 13,
    year: 2024,
    season: "Winter",
    rating: 8.8,
    synopsis: "In a world where hunters — humans who have magical abilities — must battle deadly monsters to protect the human race, Sung Jinwoo is the weakest of them all.",
    studio: "A-1 Pictures",
    status: "finished",
    popularity: 95,
  },
  {
    id: "a3",
    title: "Frieren: Beyond Journey's End",
    coverImage: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=300&h=420&fit=crop",
    bannerImage: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=1200&h=400&fit=crop",
    genre: ["Fantasy", "Adventure", "Slice of Life"],
    episodes: 28,
    year: 2023,
    season: "Fall",
    rating: 9.4,
    synopsis: "The adventure is over but life goes on for an elf mage just beginning to learn what living is all about.",
    studio: "Madhouse",
    status: "finished",
    popularity: 99,
  },
  {
    id: "a4",
    title: "Attack on Titan: The Final Chapters",
    coverImage: "https://images.unsplash.com/photo-1563089145-599997674d42?w=300&h=420&fit=crop",
    bannerImage: "https://images.unsplash.com/photo-1563089145-599997674d42?w=1200&h=400&fit=crop",
    genre: ["Action", "Dark Fantasy", "Drama"],
    episodes: 2,
    year: 2023,
    season: "Fall",
    rating: 9.2,
    synopsis: "The final chapters of Attack on Titan conclude Eren's grand and devastating plan for the world.",
    studio: "MAPPA",
    status: "finished",
    popularity: 97,
  },
  {
    id: "a5",
    title: "Dungeon Meshi",
    coverImage: "https://images.unsplash.com/photo-1604079628040-94301bb21b91?w=300&h=420&fit=crop",
    bannerImage: "https://images.unsplash.com/photo-1604079628040-94301bb21b91?w=1200&h=400&fit=crop",
    genre: ["Fantasy", "Comedy", "Adventure"],
    episodes: 24,
    year: 2024,
    season: "Winter",
    rating: 9.0,
    synopsis: "When young adventurer Laios and his company are attacked by a dragon deep in a dungeon, they devour his sister. With no money and little food, they must delve deeper and cook the monsters they face.",
    studio: "Trigger",
    status: "finished",
    popularity: 93,
  },
  {
    id: "a6",
    title: "Blue Lock",
    coverImage: "https://images.unsplash.com/photo-1614680376739-414d95ff43df?w=300&h=420&fit=crop",
    bannerImage: "https://images.unsplash.com/photo-1614680376739-414d95ff43df?w=1200&h=400&fit=crop",
    genre: ["Sports", "Action", "Drama"],
    episodes: 24,
    year: 2022,
    season: "Fall",
    rating: 8.6,
    synopsis: "Three hundred young soccer players compete against each other for the chance to become Japan's greatest striker.",
    studio: "8bit",
    status: "finished",
    popularity: 88,
  },
  {
    id: "a7",
    title: "Vinland Saga Season 2",
    coverImage: "https://images.unsplash.com/photo-1578923931302-0c7898a4ac6e?w=300&h=420&fit=crop",
    bannerImage: "https://images.unsplash.com/photo-1578923931302-0c7898a4ac6e?w=1200&h=400&fit=crop",
    genre: ["Historical", "Action", "Drama"],
    episodes: 24,
    year: 2023,
    season: "Winter",
    rating: 9.3,
    synopsis: "Thorfinn continues his journey of self-discovery as he seeks a land without war and violence — Vinland.",
    studio: "MAPPA",
    status: "finished",
    popularity: 91,
  },
  {
    id: "a8",
    title: "Jujutsu Kaisen Season 2",
    coverImage: "https://images.unsplash.com/photo-1560169897-fc0cdbdfa4d5?w=300&h=420&fit=crop",
    bannerImage: "https://images.unsplash.com/photo-1560169897-fc0cdbdfa4d5?w=1200&h=400&fit=crop",
    genre: ["Action", "Dark Fantasy", "Supernatural"],
    episodes: 23,
    year: 2023,
    season: "Summer",
    rating: 9.0,
    synopsis: "The Hidden Inventory arc reveals Gojo's past, and the Shibuya Incident Arc plunges the world into chaos.",
    studio: "MAPPA",
    status: "finished",
    popularity: 96,
  },
]

export const MOCK_ACTIVITY: ActivityPost[] = [
  {
    id: "act1",
    user: MOCK_USERS[0],
    anime: MOCK_ANIME[0],
    status: "watching",
    episode: 7,
    comment: "Episode 7 had me crying. Ufotable absolutely cooked this season — every frame is a masterpiece. If you're sleeping on this you're not real.",
    timestamp: "2 minutes ago",
    likes: 142,
    comments: 23,
    liked: false,
  },
  {
    id: "act2",
    user: MOCK_USERS[2],
    anime: MOCK_ANIME[2],
    status: "completed",
    rating: 10,
    comment: "Just finished Frieren. I don't have words. This is the best anime I have ever seen in my life. Please go watch it right now.",
    timestamp: "14 minutes ago",
    likes: 389,
    comments: 67,
    liked: true,
  },
  {
    id: "act3",
    user: MOCK_USERS[1],
    anime: MOCK_ANIME[1],
    status: "watching",
    episode: 11,
    comment: "Solo Leveling getting insane. Sung Jinwoo's power progression is just... so satisfying to watch.",
    timestamp: "1 hour ago",
    likes: 77,
    comments: 12,
    liked: false,
  },
  {
    id: "act4",
    user: MOCK_USERS[3],
    anime: MOCK_ANIME[4],
    status: "watching",
    episode: 18,
    comment: "Dungeon Meshi is genuinely hilarious. The food descriptions make me hungry every single episode. This season is carrying.",
    timestamp: "3 hours ago",
    likes: 211,
    comments: 34,
    liked: false,
  },
  {
    id: "act5",
    user: MOCK_USERS[2],
    anime: MOCK_ANIME[7],
    status: "completed",
    rating: 9,
    comment: "JJK S2 Shibuya arc is everything I needed in anime. MAPPA needs to be stopped — they're just too good.",
    timestamp: "5 hours ago",
    likes: 304,
    comments: 51,
    liked: true,
  },
  {
    id: "act6",
    user: MOCK_USERS[0],
    anime: MOCK_ANIME[6],
    status: "plan_to_watch",
    comment: "Everyone keeps recommending Vinland Saga S2. Adding it to the list. If it's bad I'm blaming all of you.",
    timestamp: "8 hours ago",
    likes: 56,
    comments: 18,
    liked: false,
  },
]

export const MY_WATCHLIST: WatchlistEntry[] = [
  { anime: MOCK_ANIME[0], status: "watching", progress: 7, userRating: undefined },
  { anime: MOCK_ANIME[2], status: "completed", progress: 28, userRating: 10 },
  { anime: MOCK_ANIME[4], status: "watching", progress: 18, userRating: undefined },
  { anime: MOCK_ANIME[3], status: "completed", progress: 2, userRating: 9 },
  { anime: MOCK_ANIME[5], status: "plan_to_watch", progress: 0, userRating: undefined },
  { anime: MOCK_ANIME[6], status: "plan_to_watch", progress: 0, userRating: undefined },
  { anime: MOCK_ANIME[1], status: "completed", progress: 13, userRating: 9 },
  { anime: MOCK_ANIME[7], status: "completed", progress: 23, userRating: 9 },
]

export const STATUS_CONFIG: Record<WatchStatus, { label: string; color: string; bg: string }> = {
  watching: { label: "Watching", color: "text-brand-cyan", bg: "bg-brand-cyan/15" },
  completed: { label: "Completed", color: "text-brand-gold", bg: "bg-brand-gold/15" },
  plan_to_watch: { label: "Plan to Watch", color: "text-muted-foreground", bg: "bg-muted" },
  dropped: { label: "Dropped", color: "text-destructive", bg: "bg-destructive/15" },
  on_hold: { label: "On Hold", color: "text-primary", bg: "bg-primary/15" },
}
