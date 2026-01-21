import { Link, useParams } from "react-router-dom"
import { Cabecalho } from "../componentes/Cabecalho"
import { AnimacaoEntrada } from "../componentes/AnimacaoEntrada"
import { useApp } from "../estado/ProvedorApp"

async function copiar(texto: string) {
  await navigator.clipboard.writeText(texto)
}

export function PaginaUnidade() {
  const { id, unidadeId } = useParams()
  const disciplinaId = id ?? ""
  const unidadeIdReal = unidadeId ?? ""

  const { obterDisciplina, obterUnidade } = useApp()
  const disciplina = obterDisciplina(disciplinaId)
  const unidade = obterUnidade(disciplinaId, unidadeIdReal)

  if (!disciplina || !unidade) {
    return (
      <div className="min-h-screen bg-slate-50">
        <Cabecalho />
        <main className="mx-auto max-w-4xl px-6 py-8">
          <Link to={`/disciplinas/${disciplinaId}`} className="text-sm font-semibold text-slate-600 hover:text-slate-900">
            ← Voltar
          </Link>

          <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h1 className="text-xl font-bold text-slate-900">Unidade não encontrada</h1>
            <p className="mt-2 text-sm text-slate-600">
              Volte e gere novamente os materiais.
            </p>
          </div>
        </main>
      </div>
    )
  }

  const plano = unidade.planoAulaTexto ?? ""
  const atividade = unidade.atividadeTexto ?? ""
  const slides = unidade.slidesTexto ?? ""

  return (
    <div className="min-h-screen bg-slate-50">
      <Cabecalho />

      <main className="mx-auto max-w-6xl px-6 py-8">
        <AnimacaoEntrada atraso={0.05}>
          <Link
            to={`/disciplinas/${disciplinaId}`}
            className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 transition hover:text-slate-900"
          >
            ← Voltar para Disciplina
          </Link>
        </AnimacaoEntrada>

        <AnimacaoEntrada atraso={0.1}>
          <section className="mt-6 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="bg-gradient-to-r from-slate-50 to-white p-6">
              <div className="text-xs font-semibold tracking-wide text-slate-500">
                UNIDADE #{unidade.id}
              </div>

              <h1 className="mt-2 text-3xl font-extrabold text-slate-900">
                {unidade.titulo}
              </h1>

              <p className="mt-2 text-sm text-slate-600">
                Disciplina: <span className="font-semibold">{disciplina.nome}</span> •{" "}
                <span className="font-semibold">{disciplina.anoSerie}</span>
              </p>

              {unidade.contexto ? (
                <div className="mt-4 rounded-2xl border border-slate-200 bg-slate-50 p-4">
                  <div className="text-xs font-semibold text-slate-600">Contexto pedagógico</div>
                  <p className="mt-2 text-sm text-slate-700">{unidade.contexto}</p>
                </div>
              ) : null}
            </div>
          </section>
        </AnimacaoEntrada>

        <div className="mt-6 grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-6">
            {unidade.materiaisSelecionados.planoAula ? (
              <AnimacaoEntrada atraso={0.14}>
                <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <h2 className="text-xl font-bold text-slate-900">Plano de aula</h2>
                      <p className="mt-1 text-sm text-slate-600">Estrutura sugerida.</p>
                    </div>
                    <button
                      onClick={() => copiar(plano)}
                      className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-indigo-700 hover:bg-indigo-50"
                    >
                      📋 Copiar
                    </button>
                  </div>
                  <pre className="mt-4 whitespace-pre-wrap rounded-xl bg-slate-50 p-4 text-sm text-slate-800">
                    {plano}
                  </pre>
                </section>
              </AnimacaoEntrada>
            ) : null}

            {unidade.materiaisSelecionados.atividadeAvaliativa ? (
              <AnimacaoEntrada atraso={0.18}>
                <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <h2 className="text-xl font-bold text-slate-900">Atividade</h2>
                      <p className="mt-1 text-sm text-slate-600">Questões + critérios.</p>
                    </div>
                    <button
                      onClick={() => copiar(atividade)}
                      className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-indigo-700 hover:bg-indigo-50"
                    >
                      📋 Copiar
                    </button>
                  </div>
                  <pre className="mt-4 whitespace-pre-wrap rounded-xl bg-slate-50 p-4 text-sm text-slate-800">
                    {atividade}
                  </pre>
                </section>
              </AnimacaoEntrada>
            ) : null}

            {unidade.materiaisSelecionados.slidesApoio ? (
              <AnimacaoEntrada atraso={0.22}>
                <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <h2 className="text-xl font-bold text-slate-900">Slides</h2>
                      <p className="mt-1 text-sm text-slate-600">Roteiro por tópicos.</p>
                    </div>
                    <button
                      onClick={() => copiar(slides)}
                      className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-indigo-700 hover:bg-indigo-50"
                    >
                      📋 Copiar
                    </button>
                  </div>
                  <pre className="mt-4 whitespace-pre-wrap rounded-xl bg-slate-50 p-4 text-sm text-slate-800">
                    {slides}
                  </pre>
                </section>
              </AnimacaoEntrada>
            ) : null}
          </div>

          <div className="lg:col-span-1 space-y-6">
            <AnimacaoEntrada atraso={0.16}>
              <section className="rounded-2xl bg-indigo-950 p-6 text-white shadow-sm">
                <div className="text-xs font-semibold tracking-wide text-white/80">BNCC — Cultura Digital</div>
                <h3 className="mt-2 text-lg font-bold">Competência 5</h3>
                <p className="mt-3 text-sm leading-relaxed text-white/90">
                  Uso crítico e responsável das tecnologias digitais: ética, responsabilidade e participação.
                </p>
              </section>
            </AnimacaoEntrada>

            <AnimacaoEntrada atraso={0.2}>
              <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <div className="text-xs font-semibold tracking-wide text-slate-500">RESUMO</div>
                <div className="mt-4 space-y-2 text-sm text-slate-700">
                  <div className="flex items-center justify-between">
                    <span>Plano de aula</span>
                    <span className="font-semibold">{unidade.materiaisSelecionados.planoAula ? "✅" : "—"}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Atividade</span>
                    <span className="font-semibold">{unidade.materiaisSelecionados.atividadeAvaliativa ? "✅" : "—"}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Slides</span>
                    <span className="font-semibold">{unidade.materiaisSelecionados.slidesApoio ? "✅" : "—"}</span>
                  </div>
                </div>
              </section>
            </AnimacaoEntrada>
          </div>
        </div>
      </main>
    </div>
  )
}
