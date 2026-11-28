from fastapi import APIRouter, HTTPException

from app.services.jolpica_client import jolpica_client

router = APIRouter(prefix="/races", tags=["races"])


@router.get("/{season}")
async def get_schedule(season: str):
    """Full race schedule for a season."""
    races = await jolpica_client.get_season_schedule(season)
    if not races:
        raise HTTPException(status_code=404, detail="Season not found")
    return races


@router.get("/{season}/{round_}/results")
async def get_results(season: str, round_: str):
    """Final classification for a single race."""
    results = await jolpica_client.get_race_results(season, round_)
    if not results:
        raise HTTPException(status_code=404, detail="Race not found")

    return [
        {
            "position": r.get("position"),
            "grid": r.get("grid"),
            "points": r.get("points"),
            "status": r.get("status"),
            "driver_code": r.get("Driver", {}).get("code"),
            "driver_id": r.get("Driver", {}).get("driverId"),
            "driver_name": f"{r.get('Driver', {}).get('givenName', '')} {r.get('Driver', {}).get('familyName', '')}".strip(),
            "constructor": r.get("Constructor", {}).get("name"),
            "fastest_lap_time": r.get("FastestLap", {}).get("Time", {}).get("time")
            if r.get("FastestLap")
            else None,
        }
        for r in results
    ]


@router.get("/{season}/{round_}/laps/{driver_id}")
async def get_driver_laps(season: str, round_: str, driver_id: str):
    """Lap-by-lap times for one driver — feeds the pace chart on the frontend."""
    laps = await jolpica_client.get_lap_times(season, round_, driver_id)
    if not laps:
        raise HTTPException(status_code=404, detail="No lap data found")
    return laps
