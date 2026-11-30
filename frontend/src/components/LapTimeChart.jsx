import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import { secondsToLapTime } from '../utils/time'

// A small fixed palette so driver lines are visually distinct and consistent
const LINE_COLORS = ['#e10600', '#00d2be', '#ffd700', '#5aa0ff', '#c084fc', '#84cc16']

export default function LapTimeChart({ chartData, driverCodes, yLabel = 'Lap time (s)' }) {
  if (!chartData || chartData.length === 0) {
    return <p>Select drivers above to compare lap times.</p>
  }

  return (
    <ResponsiveContainer width="100%" height={400}>
      <LineChart data={chartData} margin={{ top: 20, right: 20, left: 20, bottom: 20 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#2c2c3a" />
        <XAxis
          dataKey="lap"
          stroke="#9a9aa5"
          label={{ value: 'Lap', position: 'insideBottom', offset: -10, fill: '#9a9aa5' }}
        />
        <YAxis
          stroke="#9a9aa5"
          width={70}
          tickFormatter={(v) => (yLabel.startsWith('Gap') ? v.toFixed(1) : secondsToLapTime(v))}
          label={{ value: yLabel, angle: -90, position: 'insideLeft', offset: -10, style: { textAnchor: 'middle' }, fill: '#9a9aa5' }}
          domain={yLabel.startsWith('Gap') ? [0, 'auto'] : ['dataMin - 2', 'dataMax + 2']}
        />
        <Tooltip
          contentStyle={{ background: '#1f1f2b', border: '1px solid #33333f' }}
          formatter={(value) =>value == null ? 'N/A' : yLabel.startsWith('Gap') ? `${value.toFixed(3)}s` : secondsToLapTime(value)}
        />
        <Legend verticalAlign="top" height={36} />
        {driverCodes.map((code, i) => (
          <Line
            key={code}
            type="monotone"
            dataKey={code}
            stroke={LINE_COLORS[i % LINE_COLORS.length]}
            dot={false}
            connectNulls
            strokeWidth={2}
          />
        ))}
      </LineChart>
    </ResponsiveContainer>
  )
}