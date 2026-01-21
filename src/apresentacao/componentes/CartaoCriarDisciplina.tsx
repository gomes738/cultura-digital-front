export function CartaoCriarDisciplina({ onClick }: { onClick?: () => void }) {
  return (
    <button
      onClick={onClick}
      className="
        group
        min-h-[260px]
        w-full
        overflow-hidden
        rounded-2xl
        border-2 border-dashed border-slate-300
        bg-white
        text-left
        shadow-sm
        transition
        hover:-translate-y-1 hover:border-slate-400 hover:shadow-md
        active:translate-y-0 active:shadow-sm
      "
    >
      {/* “capa” superior igual aos outros cards */}
      <div className="h-[120px] bg-slate-50" />

      {/* conteúdo inferior */}
      <div className="flex flex-1 flex-col items-center justify-center gap-3 p-6">
        <div
          className="
            flex h-14 w-14 items-center justify-center
            rounded-full bg-slate-100
            text-2xl text-slate-600
            transition
            group-hover:bg-slate-200
          "
          aria-hidden="true"
        >
          +
        </div>

        <div className="text-sm font-semibold text-slate-700 transition group-hover:text-slate-900">
          Criar Disciplina
        </div>

        <div className="text-xs text-slate-500">
          Adicione uma nova disciplina e comece a gerar aulas.
        </div>
      </div>
    </button>
  )
}
