import { useMemo, useState } from "react"
import { useNavigate, useParams } from "react-router-dom"
import { Cabecalho } from "../componentes/Cabecalho"
import { AnimacaoEntrada } from "../componentes/AnimacaoEntrada"
import { useApp } from "../estado/ProvedorApp"

function criarTextoPlanoAula(tema: string, anoSerie: string) {
  return `PLANO DE AULA — ${tema}

Público-alvo: ${anoSerie}
Duração sugerida: 50 minutos

Objetivos:
- Compreender o tema "${tema}" com exemplos do cotidiano
- Desenvolver pensamento crítico sobre tecnologia e informação
- Trabalhar colaboração e comunicação

Etapas:
1) Aquecimento (5 min)
2) Exploração (15 min)
3) Atividade em grupo (20 min)
4) Socialização (5 min)
5) Fechamento/avaliação (5 min)`
}

function criarTextoAtividade(tema: string, anoSerie: string) {
  return `ATIVIDADE — ${tema}

Turma: ${anoSerie}

1) Explique com suas palavras o que significa "${tema}".
2) Cite 1 exemplo do cotidiano.
3) Faça um passo a passo (4 etapas) relacionado ao tema.

Critérios:
- Clareza
- Exemplo adequado
- Organização do passo a passo`
}

function criarTextoSlides(tema: string) {
  return `SLIDES — ${tema}

1) Título: ${tema}
2) Por que isso importa?
3) Conceitos-chave
4) Atividade
5) Socialização
6) Fechamento (BNCC)`
}

export function PaginaNovaUnidade() {
  const navigate = useNavigate()
  const { id } = useParams()
  const disciplinaId = id ?? ""

  const { obterDisciplina, criarUnidade } = useApp()
  const disciplina = obterDisciplina(disciplinaId)

  const sugestoesPorDisciplina = useMemo(
    () => ({
      matematica: [
        "Pensamento Computacional Desplugado",
        "Algoritmos no dia a dia",
        "Padrões e sequências com lógica",
      ],
      historia: [
        "Era Digital e Sociedade",
        "Desinformação e checagem de fontes",
        "Cidadania digital e ética",
      ],
      padrao: ["Cultura digital no cotidiano", "Segurança e privacidade online", "Uso consciente de tecnologia"],
    }),
    []
  )

  const [tema, setTema] = useState("")
  const [contexto, setContexto] = useState("")
  const [materiais, setMateriais] = useState({
    planoAula: true,
    atividadeAvaliativa: true,
    slidesApoio: true,
  })

  const [carregando, setCarregando] = useState(false)
  const [erro, setErro] = useState<string | null>(null)

  function voltar() {
    navigate(`/disciplinas/${disciplinaId}`)
  }

  function sugerirTema() {
    const nome = (disciplina?.nome ?? "").toLowerCase()
    const lista =
      nome.includes("mat") ? sugestoesPorDisciplina.matematica :
      nome.includes("hist") ? sugestoesPorDisciplina.historia :
      sugestoesPorDisciplina.padrao

    const escolha = lista[Math.floor(Math.random() * lista.length)]
    setTema(escolha)
  }

  function alternarMaterial(chave: "planoAula" | "atividadeAvaliativa" | "slidesApoio") {
    setMateriais((prev) => ({ ...prev, [chave]: !prev[chave] }))
  }

  function gerar() {
    setErro(null)

    if (!disciplina) {
      setErro("Disciplina inválida.")
      return
    }

    if (!tema.trim()) {
      setErro("Informe um tema para a aula (ou use a sugestão da IA).")
      return
    }

    const peloMenosUm = materiais.planoAula || materiais.atividadeAvaliativa || materiais.slidesApoio
    if (!peloMenosUm) {
      setErro("Selecione pelo menos 1 material para gerar.")
      return
    }

    setCarregando(true)

    setTimeout(() => {
      const anoSerie = disciplina.anoSerie

      const nova = criarUnidade({
        disciplinaId,
        titulo: tema.trim(),
        contexto: contexto.trim(),
        materiaisSelecionados: materiais,
        planoAulaTexto: materiais.planoAula ? criarTextoPlanoAula(tema.trim(), anoSerie) : undefined,
        atividadeTexto: materiais.atividadeAvaliativa ? criarTextoAtividade(tema.trim(), anoSerie) : undefined,
        slidesTexto: materiais.slidesApoio ? criarTextoSlides(tema.trim()) : undefined,
        geradoComIA: true,
      })

      setCarregando(false)
      navigate(`/disciplinas/${disciplinaId}/unidades/${nova.id}`)
    }, 900)
  }

  const temaValido = tema.trim().length >= 3
  const peloMenosUm = materiais.planoAula || materiais.atividadeAvaliativa || materiais.slidesApoio

  return (
    <div className="min-h-screen bg-slate-50">
      <Cabecalho />

      <main className="mx-auto max-w-4xl px-6 py-8">
        <AnimacaoEntrada atraso={0.05}>
          <button
            onClick={voltar}
            className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 transition hover:text-slate-900"
          >
            ← Voltar
          </button>

          <h1 className="mt-6 text-3xl font-extrabold text-slate-900">Nova Unidade de Ensino</h1>

          <p className="mt-2 text-slate-600">
            Disciplina:{" "}
            <span className="font-semibold text-indigo-700">
              {disciplina ? `${disciplina.nome} • ${disciplina.anoSerie}` : `#${disciplinaId}`}
            </span>
          </p>
        </AnimacaoEntrada>

        <AnimacaoEntrada atraso={0.12}>
          <section className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div>
              <label className="text-sm font-semibold text-slate-800">Tema da aula</label>

              <div className="mt-3 flex flex-col gap-3 sm:flex-row">
                <input
                  value={tema}
                  onChange={(e) => setTema(e.target.value)}
                  placeholder="Ex: Pensamento Computacional"
                  className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none transition focus:border-indigo-300 focus:ring-4 focus:ring-indigo-100"
                />

                <button
                  type="button"
                  onClick={sugerirTema}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-indigo-700 transition hover:bg-indigo-50"
                >
                  ✨ Sugestão IA
                </button>
              </div>

              <p className="mt-2 text-xs text-slate-500">
                Dica: use a sugestão para ideias alinhadas à BNCC (Cultura Digital).
              </p>
            </div>

            <div className="mt-6">
              <label className="text-sm font-semibold text-slate-800">Contexto pedagógico (opcional)</label>
              <textarea
                value={contexto}
                onChange={(e) => setContexto(e.target.value)}
                rows={4}
                placeholder="Detalhes da turma, objetivos, dificuldade, recursos disponíveis..."
                className="mt-3 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none transition focus:border-indigo-300 focus:ring-4 focus:ring-indigo-100"
              />
            </div>

            <div className="mt-6">
              <div className="flex items-center gap-2 text-sm font-semibold text-slate-800">✅ Materiais a gerar</div>

              <div className="mt-4 grid gap-3 sm:grid-cols-3">
                <button
                  type="button"
                  onClick={() => alternarMaterial("planoAula")}
                  className={[
                    "rounded-2xl border px-4 py-4 text-left transition",
                    materiais.planoAula ? "border-indigo-200 bg-indigo-50" : "border-slate-200 bg-white hover:bg-slate-50",
                  ].join(" ")}
                >
                  <div className="text-sm font-bold text-slate-900">Plano de aula</div>
                  <div className="mt-1 text-xs text-slate-600">Objetivos e etapas</div>
                </button>

                <button
                  type="button"
                  onClick={() => alternarMaterial("atividadeAvaliativa")}
                  className={[
                    "rounded-2xl border px-4 py-4 text-left transition",
                    materiais.atividadeAvaliativa ? "border-indigo-200 bg-indigo-50" : "border-slate-200 bg-white hover:bg-slate-50",
                  ].join(" ")}
                >
                  <div className="text-sm font-bold text-slate-900">Atividade</div>
                  <div className="mt-1 text-xs text-slate-600">Questões + critérios</div>
                </button>

                <button
                  type="button"
                  onClick={() => alternarMaterial("slidesApoio")}
                  className={[
                    "rounded-2xl border px-4 py-4 text-left transition",
                    materiais.slidesApoio ? "border-indigo-200 bg-indigo-50" : "border-slate-200 bg-white hover:bg-slate-50",
                  ].join(" ")}
                >
                  <div className="text-sm font-bold text-slate-900">Slides</div>
                  <div className="mt-1 text-xs text-slate-600">Roteiro por tópicos</div>
                </button>
              </div>
            </div>

            {erro ? (
              <div className="mt-6 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-semibold text-rose-700">
                {erro}
              </div>
            ) : null}

            <button
              onClick={gerar}
              disabled={carregando || !temaValido || !peloMenosUm || !disciplina}
              className={[
                "mt-7 w-full rounded-2xl px-6 py-5 text-base font-semibold text-white shadow-sm transition",
                carregando || !temaValido || !peloMenosUm || !disciplina
                  ? "bg-slate-300 cursor-not-allowed"
                  : "bg-indigo-600 hover:bg-indigo-700 active:scale-[0.99]",
              ].join(" ")}
            >
              {carregando ? "⚡ Gerando..." : "⚡ Gerar Materiais"}
            </button>
          </section>
        </AnimacaoEntrada>
      </main>
    </div>
  )
}
