import { useEffect, useState } from "react"
import { useParams, useNavigate } from "react-router-dom"
import { ArrowLeft, Clock, Tag, MapPin, Heart, Eye, Share2, Send } from "lucide-react"
import { getPost, type Post, type PostStatus } from "@/services/posts"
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
  Aberto: "border-amber-400 text-amber-600",
  "Em Andamento": "border-blue-400 text-blue-600",
  Resolvido: "border-green-400 text-green-600",
}

const PostDetailPage = () => {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const [post, setPost] = useState<Post | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [comment, setComment] = useState("")

  useEffect(() => {
    getPost(Number(id))
      .then(setPost)
      .catch((err: Error) => setError(err.message))
      .finally(() => setLoading(false))
  }, [id])

  if (loading) {
    return (
      <div className="flex min-h-svh items-center justify-center">
        <p className="text-muted-foreground">Carregando...</p>
      </div>
    )
  }

  if (error || !post) {
    return (
      <div className="flex min-h-svh items-center justify-center">
        <p className="text-destructive">{error ?? "Post não encontrado"}</p>
      </div>
    )
  }

  return (
    <div className="min-h-svh bg-background">
      <div className="max-w-2xl mx-auto px-4 pt-5">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors mb-4"
        >
          <ArrowLeft size={16} />
          Voltar
        </button>

        <img
          src={post.image}
          alt={post.title}
          className="w-full h-72 object-cover rounded-xl border"
        />

        <div className="py-5 flex flex-col gap-4">
          <div className="flex items-center gap-2">
            <span className={`flex items-center gap-1 border rounded-full px-3 py-1 text-xs font-medium ${statusStyles[post.status]}`}>
              <Clock size={11} />
              {post.status}
            </span>
            <span className="flex items-center gap-1 border rounded-full px-3 py-1 text-xs font-medium text-muted-foreground">
              <Tag size={11} />
              {post.categoria}
            </span>
          </div>

          <h1 className="text-xl font-bold leading-snug">{post.title}</h1>

          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-full bg-primary/10 text-primary flex items-center justify-center text-xs font-semibold shrink-0">
              {initials(post.author.name)}
            </div>
            <div className="flex flex-col leading-tight">
              <span className="text-sm font-medium">{post.author.name}</span>
              <span className="text-xs text-muted-foreground">{timeAgo(post.createdAt)}</span>
            </div>
          </div>

          <p className="text-sm text-foreground/80 leading-relaxed">{post.description}</p>

          <div className="flex items-center gap-2 bg-muted/50 rounded-lg px-3 py-2 text-sm text-muted-foreground">
            <MapPin size={14} className="shrink-0" />
            <span>{post.location.street}{post.location.number ? `, ${post.location.number}` : ""} — {post.location.neighborhood}</span>
          </div>

          <div className="flex items-center justify-between border-t pt-4">
            <div className="flex items-center gap-4">
              <button className="flex items-center gap-1.5 text-muted-foreground hover:text-foreground transition-colors text-sm">
                <Heart size={17} />
                <span>0</span>
              </button>
              <div className="flex items-center gap-1.5 text-muted-foreground text-sm">
                <Eye size={17} />
                <span>0 visualizações</span>
              </div>
            </div>
            <button className="flex items-center gap-1.5 text-muted-foreground hover:text-foreground transition-colors text-sm">
              <Share2 size={17} />
              <span>Compartilhar</span>
            </button>
          </div>

          <div className="flex flex-col gap-3 border-t pt-4">
            <h2 className="font-semibold text-sm">Comentários (0)</h2>
            <div className="flex items-center gap-2">
              <input
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Escreva um comentário..."
                className="flex-1 bg-background border rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-primary/30"
              />
              <button
                disabled={!comment.trim()}
                className="bg-primary/80 hover:bg-primary disabled:opacity-40 text-primary-foreground rounded-lg p-2.5 transition-colors"
              >
                <Send size={16} />
              </button>
            </div>
            <p className="text-sm text-muted-foreground text-center py-4">
              Nenhum comentário ainda. Seja o primeiro!
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default PostDetailPage
