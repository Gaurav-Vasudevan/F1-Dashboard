
export function lapTimeToSeconds(timeStr) {
  if (!timeStr) return null

  const parts = timeStr.split(':')
  if (parts.length === 2) {
    const [minutes, seconds] = parts
    return parseInt(minutes, 10) * 60 + parseFloat(seconds)
  }
  if (parts.length === 1) {
    return parseFloat(parts[0])
  }
  return null
}
export function secondsToLapTime(totalSeconds) {
  const minutes = Math.floor(totalSeconds/60)
  const seconds = totalSeconds % 60
  return `${minutes}:${seconds.toFixed(3).padStart(6, '0')}`
}