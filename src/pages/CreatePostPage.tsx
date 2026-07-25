import { useEffect, useRef, useState } from "react"
import { Camera, MapPin, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

const CATEGORIES = [
  "Infraestrutura",
  "Iluminação",
  "Saneamento",
  "Limpeza Urbana",
  "Trânsito",
  "Meio Ambiente",
]

const CreatePostPage = () => {
  const [categoria, setCategoria] = useState("")
  const [titulo, setTitulo] = useState("")
  const [descricao, setDescricao] = useState("")
  const [localizacao, setLocalizacao] = useState("")
  const [bairro, setBairro] = useState("")
  const [mediaFile, setMediaFile] = useState<File | null>(null)
  const [mediaPreview, setMediaPreview] = useState<string | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    return () => {
      if (mediaPreview) URL.revokeObjectURL(mediaPreview)
    }
  }, [mediaPreview])

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    setMediaFile(file)
    setMediaPreview(URL.createObjectURL(file))
  }

  const handleRemoveMedia = () => {
    setMediaFile(null)
    setMediaPreview(null)
    if (fileInputRef.current) fileInputRef.current.value = ""
  }

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    console.log("Novo reporte:", {
      categoria,
      titulo,
      descricao,
      localizacao,
      bairro,
      mediaFile,
    })
  }

  return (
    <div className="min-h-svh bg-background">
      <header className="sticky top-0 z-10 border-b bg-background">
        <div className="mx-auto flex max-w-2xl items-center gap-2.5 px-4 py-3.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-500">
            <MapPin className="h-4.5 w-4.5 text-white" />
          </div>
          <span className="text-lg font-bold">Alô Prefeitura</span>
        </div>
      </header>

      <div className="mx-auto max-w-2xl px-4 py-6">
        <div className="mb-6">
          <h1 className="text-2xl font-bold">Novo Reporte</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Descreva o problema para que a prefeitura possa atuar
          </p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          <div className="flex flex-col gap-2">
            <Label className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              Foto ou vídeo
            </Label>

            <input
              ref={fileInputRef}
              type="file"
              accept="image/*,video/*"
              className="hidden"
              onChange={handleFileChange}
            />

            {mediaPreview ? (
              <div className="relative overflow-hidden rounded-xl border">
                {mediaFile?.type.startsWith("image/") ? (
                  <img
                    src={mediaPreview}
                    alt="Pré-visualização"
                    className="h-48 w-full object-cover"
                  />
                ) : (
                  <div className="flex h-48 w-full items-center justify-center bg-muted/50 px-4 text-center text-sm text-muted-foreground">
                    {mediaFile?.name}
                  </div>
                )}
                <button
                  type="button"
                  onClick={handleRemoveMedia}
                  className="absolute right-2 top-2 flex h-7 w-7 items-center justify-center rounded-full bg-black/60 text-white transition-colors hover:bg-black/80"
                >
                  <X size={14} />
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="flex flex-col items-center justify-center gap-3 rounded-xl border-2 border-dashed border-input py-10 text-muted-foreground transition-colors hover:border-ring hover:text-foreground"
              >
                <Camera className="h-7 w-7" />
                <span className="text-sm font-medium">Toque para adicionar</span>
              </button>
            )}
          </div>

          <div className="flex flex-col gap-2">
            <Label className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              Categoria
            </Label>
            <Select value={categoria} onValueChange={setCategoria}>
              <SelectTrigger className="h-11 w-full rounded-xl px-3.5 text-sm">
                <SelectValue placeholder="Selecione a categoria" />
              </SelectTrigger>
              <SelectContent>
                {CATEGORIES.map((c) => (
                  <SelectItem key={c} value={c}>
                    {c}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="flex flex-col gap-2">
            <Label htmlFor="titulo" className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              Título <span className="text-emerald-500">*</span>
            </Label>
            <Input
              id="titulo"
              type="text"
              placeholder="Ex: Buraco na Rua das Flores"
              className="h-11 rounded-xl px-3.5"
              value={titulo}
              onChange={(e) => setTitulo(e.target.value)}
              required
            />
          </div>

          <div className="flex flex-col gap-2">
            <Label htmlFor="descricao" className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              Descrição <span className="text-emerald-500">*</span>
            </Label>
            <Textarea
              id="descricao"
              placeholder="Descreva o problema em detalhes..."
              className="min-h-28 rounded-xl px-3.5 py-3"
              value={descricao}
              onChange={(e) => setDescricao(e.target.value)}
              required
            />
          </div>

          <div className="flex flex-col gap-2">
            <Label htmlFor="localizacao" className="flex items-center gap-1 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              <MapPin size={12} />
              Localização <span className="text-emerald-500">*</span>
            </Label>
            <Input
              id="localizacao"
              type="text"
              placeholder="Ex: Rua das Flores, 123"
              className="h-11 rounded-xl px-3.5"
              value={localizacao}
              onChange={(e) => setLocalizacao(e.target.value)}
              required
            />
          </div>

          <div className="flex flex-col gap-2">
            <Label htmlFor="bairro" className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              Bairro
            </Label>
            <Input
              id="bairro"
              type="text"
              placeholder="Ex: Centro"
              className="h-11 rounded-xl px-3.5"
              value={bairro}
              onChange={(e) => setBairro(e.target.value)}
            />
          </div>

          <Button
            type="submit"
            className="h-12 w-full rounded-xl bg-emerald-500 text-base font-semibold text-white hover:bg-emerald-600"
          >
            Enviar Reporte
          </Button>
        </form>
      </div>
    </div>
  )
}

export default CreatePostPage
