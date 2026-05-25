import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import { Heart, MessageCircle, Eye, Share2, MapPin, Clock } from "lucide-react"
import { getPosts, type Post, type PostStatus } from "@/services/posts"
import { timeAgo } from "@/utils/timeAgo"

const initials = (name: string): string => {
  return name
    .split(" ")
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase()
}

const statusStyles: Record<PostStatus, string> = {
  Aberto: "bg-amber-500/90 text-white",
  "Em Andamento": "bg-blue-500/90 text-white",
  Resolvido: "bg-green-500/90 text-white",
}

interface PostCardProps {
  post: Post
}

const PostCard = ({ post }: PostCardProps) => {
  const navigate = useNavigate()

  return (
    <div
      className="rounded-xl border bg-card text-card-foreground shadow-sm overflow-hidden cursor-pointer group"
      onClick={() => navigate(`/posts/${post.id}`)}
    >
      <div className="relative overflow-hidden">
        <img
          src={post.image}
          alt={post.title}
          className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <span
          className={`absolute top-3 left-3 flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${statusStyles[post.status]}`}
        >
          <Clock size={11} />
          {post.status}
        </span>
      </div>

      <div className="p-4 flex flex-col gap-3">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center text-xs font-semibold shrink-0">
            {initials(post.author.name)}
          </div>
          <div className="flex flex-col leading-tight">
            <span className="text-sm font-medium">{post.author.name}</span>
            <span className="text-xs text-muted-foreground">{timeAgo(post.createdAt)}</span>
          </div>
        </div>

        <div>
          <h2 className="font-semibold text-base leading-snug">{post.title}</h2>
          <p className="text-sm text-muted-foreground mt-1 line-clamp-3">{post.description}</p>
        </div>

        <div className="flex items-center gap-1 text-xs text-muted-foreground">
          <MapPin size={12} />
          <span>{post.location.neighborhood}</span>
        </div>

        <div className="flex items-center justify-between pt-1 border-t">
          <div className="flex items-center gap-4">
            <button className="flex items-center gap-1 text-muted-foreground hover:text-foreground transition-colors text-sm">
              <Heart size={16} />
              <span>0</span>
            </button>
            <button className="flex items-center gap-1 text-muted-foreground hover:text-foreground transition-colors text-sm">
              <MessageCircle size={16} />
              <span>0</span>
            </button>
            <div className="flex items-center gap-1 text-muted-foreground text-sm">
              <Eye size={16} />
              <span>0</span>
            </div>
          </div>
          <button className="text-muted-foreground hover:text-foreground transition-colors">
            <Share2 size={16} />
          </button>
        </div>
      </div>
    </div>
  )
}

const HomePage = () => {
  const [posts, setPosts] = useState<Post[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    getPosts()
      .then(setPosts)
      .catch((err: Error) => setError(err.message))
      .finally(() => setLoading(false))
  }, [])

  if (loading) {
    return (
      <div className="flex min-h-svh items-center justify-center">
        <p className="text-muted-foreground">Carregando...</p>
      </div>
    )
  }

  if (error) {
    return (
      <div className="flex min-h-svh items-center justify-center">
        <p className="text-destructive">{error}</p>
      </div>
    )
  }

  return (
    <div className="min-h-svh bg-background">
      <div className="max-w-2xl mx-auto px-4 py-6 flex flex-col gap-4">
        {posts.map((post) => (
          <PostCard key={post.id} post={post} />
        ))}
      </div>
    </div>
  )
}

export default HomePage
