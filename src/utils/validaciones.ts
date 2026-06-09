export function fechaNoEsPasada(fechaStr: string): boolean {
  const fecha = new Date(fechaStr)
  const ahora = new Date()
  ahora.setSeconds(0, 0)
  return fecha >= ahora
}

export function fechaNoEsFutura(fechaStr: string): boolean {
  const fecha = new Date(fechaStr)
  const hoy = new Date()
  hoy.setHours(23, 59, 59, 999)
  return fecha <= hoy
}

export function motivoValido(motivo: string): boolean {
  return motivo.trim().length >= 5
}
