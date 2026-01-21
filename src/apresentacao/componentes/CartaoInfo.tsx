type Props = {
  titulo: string
  children: React.ReactNode
}

export function CartaoInfo({ titulo, children }: Props) {
  return (
   <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      <div className="mb-4 text-base font-semibold text-slate-800">{titulo}</div>
      {children}
    </section>
  )
}
