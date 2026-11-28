from pydantic import BaseModel
from typing import Optional


class RaceResultOut(BaseModel):
    season: str
    round: str
    race_name: str
    driver_code: str
    driver_name: str
    constructor: str
    grid: Optional[int] = None
    position: Optional[int] = None
    points: Optional[float] = None
    status: Optional[str] = None
    fastest_lap_time: Optional[str] = None

    class Config:
        from_attributes = True


class DriverStanding(BaseModel):
    position: int
    driver_code: str
    driver_name: str
    constructor: str
    points: float
    wins: int
