import React, { createContext, useContext, useEffect, useMemo, useState } from "react"

export type Disciplina = {
  id: string
  nome: string
  etapa: string
  anoSerie: string
  criadoEm: string // ISO
}

export type MateriaisSelecionados = {
  planoAula: boolean
  atividadeAvaliativa: boolean
  slidesApoio: boolean
}

export type Unidade = {
  id: string
  disciplinaId: string
  titulo: string
  contexto: string
  criadoEm: string // ISO
  geradoComIA: boolean
  materiaisSelecionados: MateriaisSelecionados

  // Conteúdos já “gerados” (mock agora, IA depois)
  planoAulaTexto?: string
  atividadeTexto?: string
  slidesTexto?: string
}

type EstadoApp = {
  disciplinas: Disciplina[]
  unidades: Unidade[]
}

type ContextoApp = {
  estado: EstadoApp

  criarDisciplina: (dados: Omit<Disciplina, "id" | "criadoEm">) => Disciplina
  obterDisciplina: (id: string) => Disciplina | undefined

  criarUnidade: (
    dados: Omit<
      Unidade,
      "id" | "criadoEm" | "geradoComIA"
    > & { geradoComIA?: boolean }
  ) => Unidade

  listarUnidadesPorDisciplina: (disciplinaId: string) => Unidade[]
  obterUnidade: (disciplinaId: string, unidadeId: string) => Unidade | undefined
}

const CHAVE_STORAGE = "cultura_digital_estado_v1"

const AppContext = createContext<ContextoApp | null>(null)

function gerarIdCurto() {
  return Math.random().toString(36).slice(2, 10)
}

function carregarStorage(): EstadoApp | null {
  try {
    const raw = localStorage.getItem(CHAVE_STORAGE)
    if (!raw) return null
    const parsed = JSON.parse(raw) as EstadoApp
    if (!parsed?.disciplinas || !parsed?.unidades) return null
    return parsed
  } catch {
    return null
  }
}

function salvarStorage(estado: EstadoApp) {
  try {
    localStorage.setItem(CHAVE_STORAGE, JSON.stringify(estado))
  } catch {
    // ignora falhas (modo privado, etc)
  }
}

export function ProvedorApp({ children }: { children: React.ReactNode }) {
  const [estado, setEstado] = useState<EstadoApp>(() => {
    const salvo = carregarStorage()
    if (salvo) return salvo

    // seed inicial (pra não ficar vazio)
    const seed: EstadoApp = {
      disciplinas: [
        {
          id: "1",
          nome: "Matemática",
          etapa: "Ensino Fundamental I",
          anoSerie: "5º Ano",
          criadoEm: new Date().toISOString(),
        },
        {
          id: "2",
          nome: "História",
          etapa: "Ensino Fundamental II",
          anoSerie: "9º Ano",
          criadoEm: new Date().toISOString(),
        },
      ],
      unidades: [
        {
          id: "1",
          disciplinaId: "1",
          titulo: "Pensamento Computacional Desplugado",
          contexto: "",
          criadoEm: new Date().toISOString(),
          geradoComIA: true,
          materiaisSelecionados: {
            planoAula: true,
            atividadeAvaliativa: true,
            slidesApoio: true,
          },
          planoAulaTexto: "Plano de aula (mock) — Pensamento Computacional Desplugado",
          atividadeTexto: "Atividade (mock) — Pensamento Computacional Desplugado",
          slidesTexto: "Slides (mock) — Pensamento Computacional Desplugado",
        },
      ],
    }
    return seed
  })

  useEffect(() => {
    salvarStorage(estado)
  }, [estado])

  function criarDisciplina(dados: Omit<Disciplina, "id" | "criadoEm">) {
    const nova: Disciplina = {
      id: gerarIdCurto(),
      criadoEm: new Date().toISOString(),
      ...dados,
    }

    setEstado((prev) => ({
      ...prev,
      disciplinas: [nova, ...prev.disciplinas],
    }))

    return nova
  }

  function obterDisciplina(id: string) {
    return estado.disciplinas.find((d) => d.id === id)
  }

  function criarUnidade(
    dados: Omit<Unidade, "id" | "criadoEm" | "geradoComIA"> & { geradoComIA?: boolean }
  ) {
    const nova: Unidade = {
      id: gerarIdCurto(),
      criadoEm: new Date().toISOString(),
      geradoComIA: dados.geradoComIA ?? true,
      ...dados,
    }

    setEstado((prev) => ({
      ...prev,
      unidades: [nova, ...prev.unidades],
    }))

    return nova
  }

  function listarUnidadesPorDisciplina(disciplinaId: string) {
    return estado.unidades
      .filter((u) => u.disciplinaId === disciplinaId)
      .sort((a, b) => (a.criadoEm < b.criadoEm ? 1 : -1))
  }

  function obterUnidade(disciplinaId: string, unidadeId: string) {
    return estado.unidades.find((u) => u.disciplinaId === disciplinaId && u.id === unidadeId)
  }

  const value = useMemo<ContextoApp>(
    () => ({
      estado,
      criarDisciplina,
      obterDisciplina,
      criarUnidade,
      listarUnidadesPorDisciplina,
      obterUnidade,
    }),
    [estado]
  )

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error("useApp deve ser usado dentro de <ProvedorApp />")
  return ctx
}
