"""
Thin client around the Jolpica-F1 API (Ergast-compatible successor).
Docs / base: https://api.jolpi.ca/ergast/f1

Keeping all outbound HTTP calls in one place makes it easy to add
caching, retries, or swap providers later without touching routers.
"""
import httpx

from app.config import settings


class JolpicaClient:
    def __init__(self, base_url: str = settings.jolpica_base_url):
        self.base_url = base_url.rstrip("/")

    async def _get(self, path: str, params: dict | None = None) -> dict:
        url = f"{self.base_url}{path}.json"
        async with httpx.AsyncClient(timeout=10.0) as client:
            resp = await client.get(url, params=params)
            resp.raise_for_status()
            return resp.json()

    async def get_race_results(self, season: str, round_: str) -> list[dict]:
        """Returns raw result entries for a single race."""
        data = await self._get(f"/{season}/{round_}/results")
        races = data.get("MRData", {}).get("RaceTable", {}).get("Races", [])
        if not races:
            return []
        return races[0].get("Results", [])

    async def get_season_schedule(self, season: str) -> list[dict]:
        """Returns all races for a season (name, round, date, circuit)."""
        data = await self._get(f"/{season}")
        return data.get("MRData", {}).get("RaceTable", {}).get("Races", [])

    async def get_driver_standings(self, season: str) -> list[dict]:
        data = await self._get(f"/{season}/driverStandings")
        lists = data.get("MRData", {}).get("StandingsTable", {}).get("StandingsLists", [])
        if not lists:
            return []
        return lists[0].get("DriverStandings", [])

    async def get_lap_times(self, season: str, round_: str, driver_id: str) -> list[dict]:
        """Lap-by-lap times for one driver in one race — used for pace charts."""
        data = await self._get(f"/{season}/{round_}/drivers/{driver_id}/laps", params={"limit": 100})
        races = data.get("MRData", {}).get("RaceTable", {}).get("Races", [])
        if not races:
            return []
        return races[0].get("Laps", [])


jolpica_client = JolpicaClient()
