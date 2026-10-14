export type Figure = { prefix: string; value: number; suffix: string };

/** Separa una cifra de marketing ("+10k", "99%", "4.9") en prefijo, número y sufijo. */
export function parseFigure(text: string): Figure | null {
  const match = text.match(/^(\D*?)(\d+(?:\.\d+)?)(.*)$/);
  if (!match) return null;
  return { prefix: match[1], value: Number(match[2]), suffix: match[3] };
}

/** Formatea un valor intermedio con los mismos decimales que el valor final. */
export function formatFigure(figure: Figure, current: number): string {
  const decimals = (String(figure.value).split(".")[1] ?? "").length;
  return `${figure.prefix}${current.toFixed(decimals)}${figure.suffix}`;
}
