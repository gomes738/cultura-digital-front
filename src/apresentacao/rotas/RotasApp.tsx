import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom"

import { PaginaDashboard } from "../paginas/PaginaDashboard"
import { PaginaNovaDisciplina } from "../paginas/PaginaNovaDisciplina"
import { PaginaDisciplina } from "../paginas/PaginaDisciplina"
import { PaginaNovaUnidade } from "../paginas/PaginaNovaUnidade"
import { PaginaUnidade } from "../paginas/PaginaUnidade"

export function RotasApp() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Dashboard */}
        <Route path="/" element={<PaginaDashboard />} />

        {/* Disciplina */}
        <Route path="/disciplinas/nova" element={<PaginaNovaDisciplina />} />
        <Route path="/disciplinas/:id" element={<PaginaDisciplina />} />

        {/* Unidade (Aula) */}
        <Route path="/disciplinas/:id/unidades/nova" element={<PaginaNovaUnidade />} />
        <Route path="/disciplinas/:id/unidades/:unidadeId" element={<PaginaUnidade />} />

        {/* Qualquer outra rota -> volta pro dashboard */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}
