import { useNavigate, useParams } from "react-router-dom"
import { Cabecalho } from "../componentes/Cabecalho"
import { AnimacaoEntrada } from "../componentes/AnimacaoEntrada"
import { useApp } from "../estado/ProvedorApp"

export function PaginaDisciplina() {
  const navigate = useNavigate()
  const { id } = useParams()
  const { obterDisciplina, listarUnidadesPorDisciplina } = useApp()

  const disciplinaId = id ?? ""
  const disciplina = obterDisciplina(disciplinaId)
  const unidades = listarUnidadesPorDisciplina(disciplinaId)

  if (!disciplina) {
    return (
      <div className="min-h-screen bg-slate-50">
        <Cabecalho />
        <main className="mx-auto max-w-4xl px-6 py-8">
          <button
            onClick={() => navigate("/")}
            className="text-sm font-semibold text-slate-600 hover:text-slate-900"
          >
            ← Voltar
          </button>
          <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h1 className="text-xl font-bold text-slate-900">Disciplina não encontrada</h1>
            <p className="mt-2 text-sm text-slate-600">
              Volte ao dashboard e escolha uma disciplina válida.
            </p>
          </div>
        </main>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <Cabecalho />

      <main className="mx-auto max-w-6xl px-6 py-8">
        <AnimacaoEntrada atraso={0.05}>
          <button
            onClick={() => navigate("/")}
            className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 transition hover:text-slate-900"
          >
            ← Voltar para Dashboard
          </button>
        </AnimacaoEntrada>

        <AnimacaoEntrada atraso={0.1}>
          <section className="mt-6 flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:flex-row md:items-center md:justify-between">
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-50 text-2xl text-indigo-700">
                📚
              </div>

              <div>
                <h1 className="text-2xl font-extrabold text-slate-900">{disciplina.nome}</h1>
                <p className="mt-1 text-sm text-slate-600">
                  {disciplina.anoSerie} • {disciplina.etapa}
                </p>
              </div>
            </div>

            <button
              onClick={() => navigate(`/disciplinas/${disciplina.id}/unidades/nova`)}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700 active:scale-[0.99]"
            >
              ✨ Criar Nova Aula (IA)
            </button>
          </section>
        </AnimacaoEntrada>

        <div className="mt-6 grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <AnimacaoEntrada atraso={0.16}>
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-slate-900">
                  Minhas Aulas{" "}
                  <span className="ml-2 rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
                    {unidades.length}
                  </span>
                </h2>
              </div>
            </AnimacaoEntrada>

            <AnimacaoEntrada atraso={0.2}>
              <div className="mt-4 space-y-4">
                {unidades.length === 0 ? (
                  <div className="rounded-2xl border border-slate-200 bg-white p-6 text-slate-600 shadow-sm">
                    <div className="text-lg font-bold text-slate-900">
                      Você ainda não tem aulas nessa disciplina
                    </div>
                    <p className="mt-2 text-sm text-slate-600">
                      Crie uma unidade para gerar plano de aula e atividade alinhados à BNCC.
                    </p>

                    <button
                      onClick={() => navigate(`/disciplinas/${disciplina.id}/unidades/nova`)}
                      className="mt-5 inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-700 active:scale-[0.99]"
                    >
                      Criar primeira aula
                    </button>
                  </div>
                ) : (
                  unidades.map((u) => (
                    <button
                      key={u.id}
                      onClick={() => navigate(`/disciplinas/${disciplina.id}/unidades/${u.id}`)}
                      className="w-full rounded-2xl border border-slate-200 bg-white p-5 text-left shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <div className="text-lg font-semibold text-slate-900">{u.titulo}</div>
                          <div className="mt-1 text-sm text-slate-600">
                            📅 {new Date(u.criadoEm).toLocaleDateString("pt-BR")}
                            {u.geradoComIA ? (
                              <span className="ml-3 inline-flex items-center gap-2 rounded-md border border-emerald-200 bg-emerald-50 px-2 py-1 text-xs font-semibold text-emerald-700">
                                🤖 Gerado com IA
                              </span>
                            ) : null}
                          </div>
                        </div>

                        <div className="text-slate-400">›</div>
                      </div>
                    </button>
                  ))
                )}
              </div>
            </AnimacaoEntrada>
          </div>

          <div className="lg:col-span-1 space-y-6">
            <AnimacaoEntrada atraso={0.18}>
              <div className="rounded-2xl bg-indigo-950 p-6 text-white shadow-sm">
                <div className="text-sm font-semibold opacity-90">Dica da BNCC</div>
                <p className="mt-3 text-sm leading-relaxed text-white/90">
                  Integre a <strong>Competência 5 (Cultura Digital)</strong> com ética, responsabilidade
                  e participação.
                </p>
              </div>
            </AnimacaoEntrada>

            <AnimacaoEntrada atraso={0.22}>
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <div className="text-xs font-semibold tracking-wide text-slate-500">RECURSOS RECENTES</div>

                <div className="mt-4 space-y-3 text-sm">
                  <div className="flex items-center gap-3 rounded-xl border border-slate-200 px-4 py-3">
                    <span className="text-red-500">📄</span>
                    <div>
                      <div className="font-semibold text-slate-900">BNCC_Computacao.pdf</div>
                      <div className="text-xs text-slate-500">Documento de referência</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 rounded-xl border border-slate-200 px-4 py-3">
                    <span className="text-blue-600">🔗</span>
                    <div>
                      <div className="font-semibold text-slate-900">Recursos Educacionais</div>
                      <div className="text-xs text-slate-500">Links úteis</div>
                    </div>
                  </div>
                </div>
              </div>
            </AnimacaoEntrada>
          </div>
        </div>
      </main>
    </div>
  )
}
