import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { Eye, EyeOff, Lock, Loader2, Mail, Users } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Separator } from "@/components/ui/separator"
import { useLogin } from "@/hooks/useLogin"

const LoginPage = () => {
  const navigate = useNavigate()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const { login, isLoading, error } = useLogin()

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    login({ email, password })
  }

  return (
    // Background
    <div className="flex min-h-svh flex-col items-center justify-center gap-4 bg-linear-to-br from-slate-100 to-sky-50 p-4">

      {/* Login card */}
      <Card className="w-full max-w-md shadow-lg">
        <CardContent className="flex flex-col gap-6 px-8 py-8">

          {/* Logo */}
          <div className="flex flex-col items-center gap-3">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-700">
              <Users className="h-8 w-8 text-white" />
            </div>
            <div className="text-center">
              <p className="text-xl font-bold tracking-tight">
                alô<span className="text-emerald-500">•</span>comunidade
              </p>
              <p className="text-xs uppercase tracking-widest text-muted-foreground">
                gestão de solicitações
              </p>
            </div>
          </div>

          <div className="text-center">
            <h1 className="text-xl font-semibold">Bem-vindo de volta</h1>
            <p className="mt-1 text-sm text-muted-foreground">
              Entre para acompanhar suas solicitações
            </p>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-3">

            {/* Email */}
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                type="email"
                placeholder="E-mail"
                className="h-12 pl-9"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            {/* Password */}
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                type={showPassword ? "text" : "password"}
                placeholder="Senha"
                className="h-12 pl-9 pr-10"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                tabIndex={-1}
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>

            <div className="flex justify-end">
              <a href="#" className="text-sm text-muted-foreground hover:underline">
                Esqueci minha senha
              </a>
            </div>

            {error && (
              <p className="text-center text-sm text-destructive">{error}</p>
            )}

            {/* Submit */}
            <Button
              type="submit"
              disabled={isLoading}
              className="h-12 w-full rounded-xl bg-emerald-500 text-base text-white hover:bg-emerald-600 disabled:opacity-70"
            >
              {isLoading ? (
                <Loader2 className="h-5 w-5 animate-spin" />
              ) : (
                "Entrar"
              )}
            </Button>

            <div className="flex items-center gap-3">
              <Separator className="flex-1" />
              <span className="text-xs text-muted-foreground">OU</span>
              <Separator className="flex-1" />
            </div>

            <p className="text-center text-sm text-muted-foreground">
              Ainda não tem cadastro?{" "}
              <button
                type="button"
                onClick={() => navigate("/cadastro")}
                className="font-semibold text-foreground hover:underline"
              >
                Criar conta
              </button>
            </p>

          </form>
        </CardContent>
      </Card>

    </div>
  )
}

export default LoginPage
