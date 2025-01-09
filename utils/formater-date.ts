export function formatTime(dateString: string | null | undefined): string | null {
  if (!dateString) {
    return null; // Retorna null se a data for nula ou indefinida
  }
  const date = new Date(Date.parse(dateString)); // Garantir que o ISO seja interpretado corretamente

  const hours = date.getHours().toString().padStart(2, '0');
  const minutes = date.getMinutes().toString().padStart(2, '0');
  const seconds = date.getSeconds().toString().padStart(2, '0');

  return `${hours}:${minutes}:${seconds}`;
}
