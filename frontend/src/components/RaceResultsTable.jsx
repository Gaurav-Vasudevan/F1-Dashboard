export default function RaceResultsTable({ results }) {
  if (!results || results.length === 0) {
    return <p>No results yet — pick a season and race above.</p>
  }

  return (
    <table>
      <thead>
        <tr>
          <th>Pos</th>
          <th>Driver</th>
          <th>Team</th>
          <th>Grid</th>
          <th>Points</th>
          <th>Fastest Lap</th>
          <th>Status</th>
        </tr>
      </thead>
      <tbody>
        {results.map((r) => (
          <tr key={r.driver_code + r.position}>
            <td>{r.position}</td>
            <td>{r.driver_name} ({r.driver_code})</td>
            <td>{r.constructor}</td>
            <td>{r.grid}</td>
            <td>{r.points}</td>
            <td>{r.fastest_lap_time || '—'}</td>
            <td>{r.status}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}
