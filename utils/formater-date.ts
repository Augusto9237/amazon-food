export function formatTime(dateString: string): string {
    const date = new Date(dateString);
  
    // Verificar se a data é válida
    if (isNaN(date.getTime())) {
      throw new Error('Data inválida');
    }
  
    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');
  
    return `${hours}:${minutes}`;
  }
  