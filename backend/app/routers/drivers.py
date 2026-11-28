from fastapi import APIRouter, HTTPException

from app.services.jolpica_client import jolpica_client

router = APIRouter(prefix="/drivers", tags=["drivers"])


@router.get("/standings/{season}")
async def get_driver_standings(season: str):
    """Driver championship standings for a season."""
    standings = await jolpica_client.get_driver_standings(season)
    if not standings:
        raise HTTPException(status_code=404, detail="Standings not found")

    return [
        {
            "position": int(s.get("position", 0)),
            "points": float(s.get("points", 0)),
            "wins": int(s.get("wins", 0)),
            "driver_code": s.get("Driver", {}).get("code"),
            "driver_name": f"{s.get('Driver', {}).get('givenName', '')} {s.get('Driver', {}).get('familyName', '')}".strip(),
            "constructor": s.get("Constructors", [{}])[0].get("name") if s.get("Constructors") else None,
        }
        for s in standings
    ]
