type Props = {
  nome: string
  serieAno: string
  quantidadeAulas: number
  onAcessar?: () => void
}

export function CartaoDisciplina({
  nome,
  serieAno,
  quantidadeAulas,
  onAcessar,
}: Props) {
  return (
    <div
      className="
        group
        overflow-hidden
        rounded-2xl
        border
        border-slate-200
        bg-white
        shadow-sm
        transition
        hover:-translate-y-1
        hover:shadow-md
      "
    >
      {/* Capa */}
      <div className="h-28 bg-gradient-to-r from-slate-100 to-slate-50" />

      <div className="p-5">
        {/* Série / Ano */}
        <span className="inline-flex rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
          {serieAno}
        </span>

        {/* Conteúdo */}
        <div className="mt-4 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-700 text-lg">
            📚
          </div>

          <div>
            <div className="text-lg font-semibold text-slate-900">
              {nome}
            </div>
            <div className="text-sm text-slate-500">
              {quantidadeAulas} Aulas
            </div>
          </div>
        </div>

        {/* Botão */}
        <button
          onClick={onAcessar}
          className="
            mt-5
            w-full
            rounded-xl
            border
            border-slate-200
            py-2
            text-sm
            font-semibold
            text-indigo-700
            transition
            hover:bg-indigo-50
            active:scale-[0.98]
          "
        >
          Acessar Disciplina
        </button>
      </div>
    </div>
  )
}
