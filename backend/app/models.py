from sqlalchemy import Column, Integer, String, Float

from app.database import Base


class CachedRaceResult(Base):
    """
    Local cache of race results so we're not hammering the Jolpica API
    on every request, and so historical queries are fast.
    """
    __tablename__ = "cached_race_results"

    id = Column(Integer, primary_key=True, index=True)
    season = Column(String, index=True)
    round = Column(String, index=True)
    race_name = Column(String)
    driver_code = Column(String, index=True)
    driver_name = Column(String)
    constructor = Column(String)
    grid = Column(Integer, nullable=True)
    position = Column(Integer, nullable=True)
    points = Column(Float, nullable=True)
    status = Column(String, nullable=True)
    fastest_lap_time = Column(String, nullable=True)
