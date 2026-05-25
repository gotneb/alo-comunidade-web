import api from "./api"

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
  const { data } = await api.get<Post[]>("/api/posts")
  return data
}

export const getPost = async (id: number): Promise<Post> => {
  const { data } = await api.get<Post>(`/api/posts/${id}`)
  return data
}
