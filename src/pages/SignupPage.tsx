import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { Button } from "@/components/ui/button"
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Building2, CircleCheck, IdCard, Lock, Mail, User } from "lucide-react"
import Background from "@/components/ui/background"

export default function SignupPage() {
    const navigate = useNavigate()
    const [name, setName] = useState("")
    const [email, setEmail] = useState("")
    const [cpf, setCpf] = useState("")
    const [password, setPassword] = useState("")
    const [confirmPassword, setConfirmPassword] = useState("")
    const [error, setError] = useState("")

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        if (password !== confirmPassword) {
            setError("As senhas não são iguais.")
            return
        }
        setError("")
        console.log("Cadastrar:", { name, email, password })
    }

    return (
        <div className="flex min-h-svh items-center justify-center p-4">
            <Background />
            <Card className="w-full max-w-sm p-7">
                <CardHeader className="text-center">

                    <div className="relative mb-7 flex justify-center">
                        <div className="h-14 w-14 bg-sky-950 rounded-xl flex items-center justify-center shadow-lg shadow-sky-950">
                            <Building2 className="h-7 w-7 text-primary-foreground" />
                        </div>
                    </div>

                    <CardTitle className="text-[1.65rem] font-semibold">alô<span className="text-[#24B06F]">•</span> prefeitura</CardTitle>
                    <CardDescription className="text-xs uppercase text-muted-foreground">Gestão de Reclamações Urbanas</CardDescription>

                    <div className="mt-7">
                        <CardTitle className="text-xl font-semibold" >Criar nova conta</CardTitle>
                        <CardDescription>Preencha seus dados para começar.</CardDescription>
                    </div>
                </CardHeader>

                <form onSubmit={handleSubmit}>
                    <CardContent className="flex flex-col gap-4">
                        <div className="flex flex-col gap-1.5">
                            <Label htmlFor="name">Nome</Label>

                            <div className="relative flex items-center " >
                                <div className="absolute left-3 z-10 text-muted-foreground pointer-events-none">
                                    <User className="h-4 w-4"></User>
                                </div>
                                <Input className="py-5 pl-10"
                                    id="name"
                                    type="text"
                                    placeholder="Nome completo"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    required
                                />
                            </div>
                        </div>

                        <div className="flex flex-col gap-1.5">
                            <Label htmlFor="cpf">CPF</Label>

                            <div className="relative flex items-center">

                                <div className="absolute left-3 z-10 text-muted-foreground pointer-events-none">
                                    <IdCard className="h-4 w-4"></IdCard>
                                </div>

                                <Input className="pl-10 py-5"
                                    id="cpf"
                                    type="text"
                                    placeholder="CPF"
                                    value={cpf}
                                    onChange={(e) => setCpf(e.target.value)}
                                    required
                                />
                            </div>

                        </div>

                        <div className="flex flex-col gap-1.5">
                            <Label htmlFor="email">Email</Label>

                            <div className="relative flex items-center">
                                <div className="absolute left-3 z-10 text-muted-foreground pointer-events-none">
                                    <Mail className="h-4 w-4"></Mail>
                                </div>
                                <Input className="pl-10 py-5"
                                    id="email"
                                    type="email"
                                    placeholder="voce@exemplo.com"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    required
                                />
                            </div>

                        </div>

                        <div className="flex flex-col gap-1.5">
                            <Label htmlFor="password">Senha</Label>
                            <div className="relative flex items-center">
                                <div className="absolute left-3 z-10 text-muted-foreground pointer-events-none">
                                    <Lock className="h-4 w-4"></Lock>
                                </div>

                                <Input className="pl-10 py-5"
                                    id="password"
                                    type="password"
                                    placeholder="••••••••"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    required
                                />
                            </div>
                        </div>

                        <div className="flex flex-col gap-1.5">
                            <Label htmlFor="confirm-password">Confirmar senha</Label>

                            <div className="relative flex items-center">
                                <div className="absolute left-3 z-10 text-muted-foreground pointer-events-none">
                                    <Lock className="h-4 w-4"></Lock>
                                </div>
                                <Input className="pl-10 py-5"
                                    id="confirm-password"
                                    type="password"
                                    placeholder="••••••••"
                                    value={confirmPassword}
                                    onChange={(e) => setConfirmPassword(e.target.value)}
                                    required
                                />
                            </div>

                            {error && <p className="text-sm text-destructive">{error}</p>}
                        </div>
                    </CardContent>

                    <CardFooter className="relative flex flex-col gap-3 mt-7">

                        <Button type="submit" className="w-full bg-[#25B170] p-6">
                            <CircleCheck></CircleCheck>
                            Criar conta
                        </Button>

                        <p className="text-center text-sm text-muted-foreground">
                            Já tem uma conta?{" "}
                            <button
                                type="button"
                                onClick={() => navigate("/entrar")}
                                className="text-foreground hover:underline"
                            >
                                Entrar
                            </button>
                        </p>
                    </CardFooter>
                </form>
            </Card>
        </div >
    )
}
