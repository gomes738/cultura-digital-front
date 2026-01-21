import { useMemo, useState } from "react"
import { useNavigate } from "react-router-dom"
import { Cabecalho } from "../componentes/Cabecalho"
import { AnimacaoEntrada } from "../componentes/AnimacaoEntrada"
import { useApp } from "../estado/ProvedorApp"

type EtapaEnsino =
  | "Educação Infantil"
  | "Ensino Fundamental I"
  | "Ensino Fundamental II"
  | "Ensino Médio"

export function PaginaNovaDisciplina() {
  const navigate = useNavigate()
  const { criarDisciplina } = useApp()

  const [nome, setNome] = useState("")
  const [etapa, setEtapa] = useState<EtapaEnsino>("Ensino Fundamental I")
  const [anoSerie, setAnoSerie] = useState("")

  const anosPorEtapa: Record<EtapaEnsino, string[]> = useMemo(
    () => ({
      "Educação Infantil": ["Creche (0-3)", "Pré-escola (4-5)"],
      "Ensino Fundamental I": ["1º Ano", "2º Ano", "3º Ano", "4º Ano", "5º Ano"],
      "Ensino Fundamental II": ["6º Ano", "7º Ano", "8º Ano", "9º Ano"],
      "Ensino Médio": ["1ª Série", "2ª Série", "3ª Série"],
    }),
    []
  )

  const opcoesAnoSerie = anosPorEtapa[etapa]

  useMemo(() => {
    if (!anoSerie && opcoesAnoSerie.length > 0) setAnoSerie(opcoesAnoSerie[0])
    if (anoSerie && !opcoesAnoSerie.includes(anoSerie)) setAnoSerie(opcoesAnoSerie[0] ?? "")
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [etapa])

  function onCancelar() {
    navigate(-1)
  }

  function onCriar() {
    const nomeLimpo = nome.trim()
    if (!nomeLimpo || !anoSerie) return

    criarDisciplina({
      nome: nomeLimpo,
      etapa,
      anoSerie,
    })

    navigate("/")
  }

  const podeCriar = nome.trim().length >= 2 && anoSerie.length > 0

  return (
    <div className="min-h-screen bg-slate-50">
      <Cabecalho />

      <main className="mx-auto max-w-4xl px-6 py-8">
        <AnimacaoEntrada atraso={0.05}>
          <button
            onClick={() => navigate(-1)}
            className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 transition hover:text-slate-900"
          >
            ← Voltar
          </button>

          <h1 className="mt-6 text-3xl font-extrabold text-slate-900">Nova Disciplina</h1>
          <p className="mt-2 text-slate-600">
            Cadastre uma disciplina com <strong>nome</strong> e <strong>ano/série</strong>.
          </p>
        </AnimacaoEntrada>

        <AnimacaoEntrada atraso={0.12}>
          <section className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="grid gap-5">
              <div>
                <label className="text-sm font-semibold text-slate-800">Nome da disciplina</label>
                <p className="mt-1 text-sm text-slate-500">
                  Ex.: Matemática • Matemática - Turma A • Cultura Digital
                </p>
                <input
                  value={nome}
                  onChange={(e) => setNome(e.target.value)}
                  placeholder="Digite o nome da disciplina"
                  className="mt-3 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none transition focus:border-indigo-300 focus:ring-4 focus:ring-indigo-100"
                />
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <label className="text-sm font-semibold text-slate-800">Etapa</label>
                  <select
                    value={etapa}
                    onChange={(e) => setEtapa(e.target.value as EtapaEnsino)}
                    className="mt-3 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none transition focus:border-indigo-300 focus:ring-4 focus:ring-indigo-100"
                  >
                    <option value="Educação Infantil">Educação Infantil</option>
                    <option value="Ensino Fundamental I">Ensino Fundamental I</option>
                    <option value="Ensino Fundamental II">Ensino Fundamental II</option>
                    <option value="Ensino Médio">Ensino Médio</option>
                  </select>
                </div>

                <div>
                  <label className="text-sm font-semibold text-slate-800">Ano / Série</label>
                  <select
                    value={anoSerie || (opcoesAnoSerie[0] ?? "")}
                    onChange={(e) => setAnoSerie(e.target.value)}
                    className="mt-3 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none transition focus:border-indigo-300 focus:ring-4 focus:ring-indigo-100"
                  >
                    {opcoesAnoSerie.map((op) => (
                      <option key={op} value={op}>
                        {op}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="mt-2 flex flex-col gap-3 sm:flex-row sm:justify-end">
                <button
                  onClick={onCancelar}
                  className="rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
                >
                  Cancelar
                </button>

                <button
                  onClick={onCriar}
                  disabled={!podeCriar}
                  className={[
                    "rounded-xl px-6 py-3 text-sm font-semibold text-white transition",
                    podeCriar
                      ? "bg-indigo-600 hover:bg-indigo-700 active:scale-[0.99]"
                      : "bg-slate-300 cursor-not-allowed",
                  ].join(" ")}
                >
                  Criar disciplina
                </button>
              </div>
            </div>
          </section>
        </AnimacaoEntrada>
      </main>
    </div>
  )
}


