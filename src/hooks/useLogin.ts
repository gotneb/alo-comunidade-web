import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { isAxiosError } from "axios"
import { login as loginRequest } from "@/services/auth"

export const useLogin = () => {
  const navigate = useNavigate()
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const login = async ({ email, password }: { email: string; password: string }) => {
    setIsLoading(true)
    setError(null)

    try {
      const token = await loginRequest(email, password)
      localStorage.setItem("token", token)
      navigate("/home")
    } catch (err) {
      const message = isAxiosError(err)
        ? (err.response?.data?.error ?? "Erro inesperado")
        : "Erro inesperado"
      setError(message)
    } finally {
      setIsLoading(false)
    }
  }

  return { login, isLoading, error }
}
