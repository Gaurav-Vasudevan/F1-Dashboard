import { useState, useEffect } from 'react'
import { api } from '../api/client'
import RaceResultsTable from '../components/RaceResultsTable'
import LapTimeChart from '../components/LapTimeChart'
import { lapTimeToSeconds } from '../utils/time'
import { computeGapToLeader } from '../utils/gapToLeader'

const CURRENT_SEASON = new Date().getFullYear().toString()
const MAX_COMPARE_DRIVERS = 4

export default function Home() {
  const [season, setSeason] = useState(CURRENT_SEASON)
  const [schedule, setSchedule] = useState([])
  const [selectedRound, setSelectedRound] = useState('')
  const [results, setResults] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  // Lap chart state
  const [selectedDrivers, setSelectedDrivers] = useState([]) // array of driver_code
  const [chartData, setChartData] = useState([])
  const [chartLoading, setChartLoading] = useState(false)
  const [viewMode, setViewMode] = useState('lap') // 'lap' or 'gap'

  useEffect(() => {
    api
      .getSchedule(season)
      .then((races) => {
        setSchedule(races)
        setSelectedRound(races[0]?.round || '')
      })
      .catch((e) => setError(e.message))
  }, [season])

  useEffect(() => {
    if (!selectedRound) return
    setLoading(true)
    setError(null)
    setSelectedDrivers([]) // reset chart selection on race change
    setChartData([])
    api
      .getRaceResults(season, selectedRound)
      .then(setResults)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false))
  }, [season, selectedRound])

  function toggleDriver(driverCode) {
    setSelectedDrivers((prev) => {
      if (prev.includes(driverCode)) {
        return prev.filter((c) => c !== driverCode)
      }
      if (prev.length >= MAX_COMPARE_DRIVERS) return prev // cap comparisons for chart readability
      return [...prev, driverCode]
    })
  }

  // Whenever the selected drivers change, fetch each driver's laps and
  // merge them into one array shaped for Recharts: [{ lap: 1, VER: 92.1, HAM: 92.4 }, ...]
  useEffect(() => {
    if (selectedDrivers.length === 0) {
      setChartData([])
      return
    }

    const driversToFetch = results.filter((r) => selectedDrivers.includes(r.driver_code))

    setChartLoading(true)
    Promise.all(
      driversToFetch.map((d) =>
        api
          .getDriverLaps(season, selectedRound, d.driver_id)
          .then((laps) => ({ code: d.driver_code, laps }))
      )
    )
      .then((allDriversLaps) => {
        const lapMap = {} // lap number -> { lap, [driverCode]: seconds }

        for (const { code, laps } of allDriversLaps) {
          for (const lap of laps) {
            const lapNum = parseInt(lap.number, 10)
            const timing = lap.Timings?.[0]?.time
            const seconds = lapTimeToSeconds(timing)

            if (!lapMap[lapNum]) lapMap[lapNum] = { lap: lapNum }
            lapMap[lapNum][code] = seconds
          }
        }

        const merged = Object.values(lapMap).sort((a, b) => a.lap - b.lap)
        setChartData(merged)
      })
      .catch((e) => setError(e.message))
      .finally(() => setChartLoading(false))
  }, [selectedDrivers, results, season, selectedRound])

  // Pick which data the chart gets: raw lap times or gap to leader
  const displayData =
    viewMode === 'gap' ? computeGapToLeader(chartData, selectedDrivers) : chartData

  return (
    <div className="container">
      <div style={{ marginBottom: '1rem' }}>
        <label>
          Season:{' '}
          <select value={season} onChange={(e) => setSeason(e.target.value)}>
            {Array.from({ length: 6 }, (_, i) => CURRENT_SEASON - i).map((y) => (
              <option key={y} value={y}>{y}</option>
            ))}
          </select>
        </label>
        <label style={{ marginLeft: '1rem' }}>
          Race:{' '}
          <select value={selectedRound} onChange={(e) => setSelectedRound(e.target.value)}>
            {schedule.map((r) => (
              <option key={r.round} value={r.round}>{r.raceName}</option>
            ))}
          </select>
        </label>
      </div>

      {loading && <p>Loading results…</p>}
      {error && <p style={{ color: 'salmon' }}>Error: {error}</p>}
      {!loading && !error && <RaceResultsTable results={results} />}

      {!loading && results.length > 0 && (
        <>
          <h3 style={{ marginTop: '2rem' }}>Compare lap times</h3>
          <p style={{ color: '#9a9aa5', fontSize: '0.85rem' }}>
            Pick up to {MAX_COMPARE_DRIVERS} drivers.
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1rem' }}>
            {results.map((r) => (
              <button
                key={r.driver_code}
                onClick={() => toggleDriver(r.driver_code)}
                style={{
                  background: selectedDrivers.includes(r.driver_code) ? '#e10600' : '#1f1f2b',
                  opacity:
                    !selectedDrivers.includes(r.driver_code) &&
                    selectedDrivers.length >= MAX_COMPARE_DRIVERS
                      ? 0.4
                      : 1,
                }}
              >
                {r.driver_code}
              </button>
            ))}
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <button onClick={() => setViewMode('lap')}>Lap time</button>
            <button onClick={() => setViewMode('gap')}>Gap to leader</button>
          </div>

          {chartLoading ? (
            <p>Loading lap times…</p>
          ) : (
            <LapTimeChart
              chartData={displayData}
              driverCodes={selectedDrivers}
              yLabel={viewMode === 'gap' ? 'Gap to leader (s)' : 'Lap time (s)'}
            />
          )}
        </>
      )}
    </div>
  )
}