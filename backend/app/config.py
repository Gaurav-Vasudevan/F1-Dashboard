from pydantic_settings import BaseSettings


class Settings(BaseSettings):
    jolpica_base_url: str = "https://api.jolpi.ca/ergast/f1"
    database_url: str = "sqlite:///./f1.db"
    frontend_origin: str = "http://localhost:5173"

    class Config:
        env_file = ".env"


settings = Settings()
