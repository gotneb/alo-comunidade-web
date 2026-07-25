import type { Post } from "./posts"

export const mockPosts: Post[] = [
  {
    id: 1,
    title: "Buraco enorme na Rua das Palmeiras",
    description:
      "Há mais de duas semanas existe um buraco grande no meio da via, próximo ao número 450. Já causou danos em pelo menos três carros que passaram por ali durante a noite.",
    image: "https://picsum.photos/seed/buraco-rua/600/400",
    location: {
      state: "SP",
      city: "São Paulo",
      neighborhood: "Vila Mariana",
      street: "Rua das Palmeiras",
      number: "450",
    },
    status: "Aberto",
    categoria: "Infraestrutura",
    createdAt: "2026-07-23T14:30:00.000Z",
    author: { id: 101, name: "Carlos Eduardo" },
  },
  {
    id: 2,
    title: "Iluminação pública apagada na praça central",
    description:
      "Todos os postes da Praça da Matriz estão apagados há cerca de uma semana, deixando o local perigoso durante a noite para quem passa a pé.",
    image: "https://picsum.photos/seed/iluminacao-praca/600/400",
    location: {
      state: "SP",
      city: "São Paulo",
      neighborhood: "Centro",
      street: "Praça da Matriz",
    },
    status: "Em Andamento",
    categoria: "Iluminação",
    createdAt: "2026-07-22T09:15:00.000Z",
    author: { id: 102, name: "Fernanda Souza" },
  },
  {
    id: 3,
    title: "Vazamento de água na calçada",
    description:
      "Um cano estourado está jogando água na calçada em frente ao mercado, formando uma poça grande que já atrai mosquitos.",
    image: "https://picsum.photos/seed/vazamento-agua/600/400",
    location: {
      state: "SP",
      city: "São Paulo",
      neighborhood: "Jardim Europa",
      street: "Avenida das Acácias",
      number: "1200",
    },
    status: "Resolvido",
    categoria: "Saneamento",
    createdAt: "2026-07-18T18:45:00.000Z",
    author: { id: 103, name: "Ricardo Almeida" },
  },
  {
    id: 4,
    title: "Lixo acumulado no terreno baldio",
    description:
      "Moradores vêm despejando entulho e lixo doméstico em um terreno vazio na esquina, causando mau cheiro e atraindo animais.",
    image: "https://picsum.photos/seed/lixo-terreno/600/400",
    location: {
      state: "SP",
      city: "São Paulo",
      neighborhood: "Vila Mariana",
      street: "Rua Girassol",
      number: "88",
    },
    status: "Aberto",
    categoria: "Limpeza Urbana",
    createdAt: "2026-07-24T20:10:00.000Z",
    author: { id: 104, name: "Juliana Martins" },
  },
  {
    id: 5,
    title: "Semáforo quebrado no cruzamento movimentado",
    description:
      "O semáforo da esquina com a avenida principal está piscando amarelo há dias, causando confusão e quase resultando em acidentes no horário de pico.",
    image: "https://picsum.photos/seed/semaforo-cruzamento/600/400",
    location: {
      state: "SP",
      city: "São Paulo",
      neighborhood: "Moema",
      street: "Avenida Ibirapuera",
    },
    status: "Em Andamento",
    categoria: "Trânsito",
    createdAt: "2026-07-24T08:00:00.000Z",
    author: { id: 105, name: "Paulo Henrique" },
  },
  {
    id: 6,
    title: "Poda de árvore necessária na Rua dos Ipês",
    description:
      "Os galhos de uma árvore estão encostando na fiação elétrica e podem causar um problema sério em dias de chuva forte.",
    image: "https://picsum.photos/seed/poda-arvore/600/400",
    location: {
      state: "SP",
      city: "São Paulo",
      neighborhood: "Vila Mariana",
      street: "Rua dos Ipês",
      number: "320",
    },
    status: "Resolvido",
    categoria: "Meio Ambiente",
    createdAt: "2026-07-15T11:20:00.000Z",
    author: { id: 101, name: "Carlos Eduardo" },
  },
]
