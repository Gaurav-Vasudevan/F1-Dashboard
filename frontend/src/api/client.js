const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:8000'

async function request(path) {
  const res = await fetch(`${API_BASE}${path}`)
  if (!res.ok) {
    throw new Error(`API error ${res.status}: ${path}`)
  }
  return res.json()
}

export const api = {
  getSchedule: (season) => request(`/races/${season}`),
  getRaceResults: (season, round) => request(`/races/${season}/${round}/results`),
  getDriverLaps: (season, round, driverId) =>
    request(`/races/${season}/${round}/laps/${driverId}`),
  getDriverStandings: (season) => request(`/drivers/standings/${season}`),
}
