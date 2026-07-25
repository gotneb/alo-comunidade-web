// import api from "./api"

export const login = async (email: string, password: string): Promise<string> => {
  // const { data } = await api.post<{ token: string }>("/auth/login", { email, password })
  // return data.token
  return btoa(`mock-token:${email}:${password}`)
}
