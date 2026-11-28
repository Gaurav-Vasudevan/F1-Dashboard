/**
 * Converts an F1 lap time string like "1:32.456" or "32.456" into seconds.
 * Returns null if the string can't be parsed (missing lap, DNF, etc).
 */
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
export function computeGapToLeader(chartData, driverCodes) {
    const cumulativeTotals = {}
    driverCodes.forEach((driverCode) => (cumulativeTotals[driverCode] = 0))

    const gapData = []

    for (const lapRow of chartData) {
        driverCodes.forEach((driverCode) => {
            const driverLapTime = lapRow[driverCode]
            if (driverLapTime !== undefined) {
                cumulativeTotals[driverCode] += driverLapTime
            }
        })

        // Step 2: find the leader's cumulative time (new code goes here)
        // Step 3: build the gap row (after that)
    }

    return gapData
}