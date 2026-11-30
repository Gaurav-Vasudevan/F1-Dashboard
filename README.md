# F1 Dashboard

A live/historical F1 timing and strategy dashboard. Personal portfolio project.



**Stack:** FastAPI (Python) backend · React + Vite frontend · SQLite for dev (swap for Postgres in prod) · Data from the [Jolpica-F1 API](https://api.jolpi.ca) (Ergast-compatible).

## Project structure

```
f1-dashboard/
├── backend/
│   ├── app/
│   │   ├── main.py              # FastAPI app + CORS
│   │   ├── config.py            # Settings (env vars)
│   │   ├── database.py          # SQLAlchemy engine/session
│   │   ├── models.py            # DB models (result caching)
│   │   ├── schemas.py           # Pydantic response models
│   │   ├── services/
│   │   │   └── jolpica_client.py  # Wraps calls to the F1 data API
│   │   └── routers/
│   │       ├── races.py         # /races endpoints
│   │       └── drivers.py       # /drivers endpoints
│   ├── requirements.txt
│   └── .env.example
└── frontend/
    ├── src/
    │   ├── main.jsx / App.jsx
    │   ├── api/client.js        # fetch wrapper for the backend
    │   ├── components/          # RaceResultsTable, etc.
    │   └── pages/Home.jsx       # Season/race picker + results
    ├── package.json
    └── vite.config.js
```

## Getting started

### Backend
```bash
cd backend
python -m venv .venv
source .venv/bin/activate   # Windows: .venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env
uvicorn app.main:app --reload --port 8000
```
API docs will be live at `http://localhost:8000/docs` (FastAPI gives you this for free — great for demoing in interviews).

### Frontend
```bash
cd frontend
npm install
npm run dev
```
App runs at `http://localhost:5173`.

## What's built (MVP)
- [x] Pull season schedule from Jolpica-F1
- [x] Pull and display final race results (position, grid, points, fastest lap)
- [x] Basic driver standings endpoint
- [x] Season/race picker UI

## Roadmap
- [ ] **Lap time charts** — line chart of lap times per driver across a race (Recharts, using `/races/{season}/{round}/laps/{driver_id}`)
- [ ] **Gap-to-leader over time** chart
- [ ] **Tire stint visualization** — who pitted when, what compound (needs pit stop data from the API)
- [ ] **Driver/team comparison view** — head-to-head across a season
- [ ] **Result caching** — write fetched results into `cached_race_results` (model already scaffolded in `models.py`) so repeat queries hit your DB, not the API
- [ ] **Deploy** — frontend on Vercel, backend + Postgres on Render/Railway
- [ ] Stretch: "what-if" pit strategy simulator using historical undercut/overcut data

## Notes
- The Jolpica-F1 API is the community successor to the now-retired Ergast API — same data shape, active maintenance.
- Rate limit yourself when testing — cache aggressively once the caching layer is built.
