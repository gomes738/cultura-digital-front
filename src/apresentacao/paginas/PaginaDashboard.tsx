import { useNavigate } from "react-router-dom"
import { CartaoCriarDisciplina } from "../componentes/CartaoCriarDisciplina"
import { CartaoDisciplina } from "../componentes/CartaoDisciplina"
import { CartaoInfo } from "../componentes/CartaoInfo"
import { Cabecalho } from "../componentes/Cabecalho"
import { AnimacaoEntrada } from "../componentes/AnimacaoEntrada"
import { useApp } from "../estado/ProvedorApp"

export function PaginaDashboard() {
  const navigate = useNavigate()
  const { estado, listarUnidadesPorDisciplina } = useApp()

  const disciplinas = estado.disciplinas.map((d) => ({
    ...d,
    quantidadeAulas: listarUnidadesPorDisciplina(d.id).length,
  }))

  return (
    <div className="min-h-screen bg-slate-50">
      <Cabecalho />

      <main className="mx-auto max-w-6xl px-6 py-8">
        {/* Cards superiores */}
        <div className="grid gap-6 md:grid-cols-2">
          {/* Card roxo – ação rápida */}
          <AnimacaoEntrada atraso={0.05}>
            <section
              className="
                relative
                min-h-[220px]
                overflow-hidden
                rounded-2xl
                bg-gradient-to-br from-indigo-600 to-violet-600
                p-6
                text-white
                shadow-md
                flex flex-col
              "
            >
              <div className="text-sm opacity-90">Ação rápida</div>

              <div className="mt-2 text-2xl font-bold">Gerar materiais com IA</div>

              <p className="mt-2 text-sm text-white/90">
                Crie uma unidade e gere plano de aula e atividade alinhados à BNCC.
              </p>

              <button
                onClick={() => {
                  // por enquanto manda pra primeira disciplina
                  const primeira = estado.disciplinas[0]
                  if (primeira) navigate(`/disciplinas/${primeira.id}/unidades/nova`)
                  else navigate("/disciplinas/nova")
                }}
                className="
                  mt-auto
                  w-full
                  rounded-2xl
                  bg-white/20
                  px-6 py-5
                  text-base font-semibold
                  shadow-sm
                  transition
                  hover:bg-white/30
                  active:scale-[0.99]
                "
              >
                Criar nova aula
              </button>

              {/* brilho decorativo */}
              <div className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-white/10 blur-2xl" />
              {/* bolha decorativa */}
              <div className="pointer-events-none absolute -bottom-8 -right-8 h-40 w-40 rounded-full border-[18px] border-white/10" />
            </section>
          </AnimacaoEntrada>

          {/* Histórico */}
          <AnimacaoEntrada atraso={0.12}>
            <CartaoInfo titulo="Histórico Recente">
              <div className="space-y-4">
                <div>
                  <strong>Plano de aula</strong>
                  <p className="text-sm text-slate-500">
                    (mock) • Hoje
                  </p>
                </div>

                <div className="h-px bg-slate-100" />

                <div>
                  <strong>Atividade</strong>
                  <p className="text-sm text-slate-500">(mock) • Ontem</p>
                </div>
              </div>
            </CartaoInfo>
          </AnimacaoEntrada>
        </div>

        {/* Disciplinas */}
        <div className="mt-10">
          <AnimacaoEntrada atraso={0.18}>
            <h2 className="text-2xl font-bold text-slate-900">Suas Disciplinas</h2>
          </AnimacaoEntrada>

          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {disciplinas.map((d, i) => (
              <AnimacaoEntrada key={d.id} atraso={0.22 + i * 0.06}>
                <CartaoDisciplina
                  nome={d.nome}
                  serieAno={`${d.anoSerie}`}
                  quantidadeAulas={d.quantidadeAulas}
                  onAcessar={() => navigate(`/disciplinas/${d.id}`)}
                />
              </AnimacaoEntrada>
            ))}

            <AnimacaoEntrada atraso={0.22 + disciplinas.length * 0.06}>
              <CartaoCriarDisciplina onClick={() => navigate("/disciplinas/nova")} />
            </AnimacaoEntrada>
          </div>
        </div>
      </main>
    </div>
  )
}
