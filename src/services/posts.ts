// import api from "./api"
import { mockPosts } from "./mockData"

export type PostStatus = "Aberto" | "Em Andamento" | "Resolvido"

export interface Post {
  id: number
  title: string
  description: string
  image: string
  location: {
    state: string
    city: string
    neighborhood: string
    street: string
    number?: string
  }
  status: PostStatus
  categoria: string
  createdAt: string
  author: {
    id: number
    name: string
  }
}

export const getPosts = async (): Promise<Post[]> => {
  // const { data } = await api.get<Post[]>("/api/posts")
  // return data
  return mockPosts
}

export const getPost = async (id: number): Promise<Post> => {
  // const { data } = await api.get<Post>(`/api/posts/${id}`)
  // return data
  const post = mockPosts.find((p) => p.id === id)
  if (!post) throw new Error("Post não encontrado")
  return post
}
