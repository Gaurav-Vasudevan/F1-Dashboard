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

        const leaderTime = Math.min(...Object.values(cumulativeTotals))

        const gapRow = { lap: lapRow.lap }
        driverCodes.forEach((driverCode) => {
            gapRow[driverCode] = cumulativeTotals[driverCode] - leaderTime
        })

        gapData.push(gapRow)
    }

    return gapData
}