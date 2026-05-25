export const timeAgo = (dateStr: string): string => {
  const diff = Date.now() - new Date(dateStr).getTime()
  const minutes = Math.floor(diff / 60_000)
  if (minutes < 60) return `há ${minutes} min`
  const hours = Math.floor(minutes / 60)
  if (hours < 24) return `há ${hours}h`
  const days = Math.floor(hours / 24)
  if (days < 30) return `há ${days} dia${days > 1 ? "s" : ""}`
  const months = Math.floor(days / 30)
  if (months < 12) return `há cerca de ${months} ${months > 1 ? "meses" : "mês"}`
  const years = Math.floor(months / 12)
  return `há ${years} ano${years > 1 ? "s" : ""}`
}
