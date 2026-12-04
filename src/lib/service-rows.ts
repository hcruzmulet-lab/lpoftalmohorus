/**
 * Fila abierta tras un clic en la lista de servicios.
 * Con puntero que hace hover (escritorio) el hover ya abre la fila y el clic la mantiene;
 * en pantallas táctiles el toque alterna abrir y cerrar.
 */
export function nextOpenRow(open: string, clicked: string, hoverCapable: boolean): string {
  if (hoverCapable) return clicked;
  return open === clicked ? "" : clicked;
}
