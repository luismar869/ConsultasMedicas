import { HistorialPaciente } from '../components/historial/HistorialPaciente'

export function HistorialPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-8 space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Historial clínico</h1>
        <p className="text-sm text-muted-foreground">Consulta y registro de evoluciones por paciente</p>
      </div>
      <HistorialPaciente />
    </div>
  )
}
