# F1 Dashboard

A live/historical F1 timing and strategy dashboard. Personal portfolio project.

**Stack:** FastAPI (Python) backend · React + Vite frontend · Recharts for charts · SQLite for dev (swap for Postgres in prod) · Data from the [Jolpica-F1 API](https://api.jolpi.ca) (Ergast-compatible).

![Gap to leader chart](Docs/gap-chart.png)


## Features
- Browse any season and race, with final results (position, grid, points, fastest lap, status)
- **Lap time comparison:** pick up to 4 drivers and plot their lap times lap by lap
- **Gap to leader:** toggle the same chart to show how far each driver is behind the race leader, calculated from cumulative race time
- Safety Car and red flag periods are easy to spot as shared spikes in lap time

## Project structure

```
f1-dashboard/
├── backend/
│   ├── app/
│   │   ├── main.py              # FastAPI app + CORS
│   │   ├── config.py            # Settings (env vars)
│   │   ├── database.py          # SQLAlchemy engine/session
│   │   ├── models.py            # DB models (result caching, not yet used)
│   │   ├── schemas.py           # Pydantic response models
│   │   ├── services/
│   │   │   └── jolpica_client.py  # Wraps calls to the F1 data API
│   │   └── routers/
│   │       ├── races.py         # /races endpoints (schedule, results, laps)
│   │       └── drivers.py       # /drivers endpoints (standings)
│   ├── requirements.txt
│   └── .env.example
└── frontend/
    ├── src/
    │   ├── main.jsx / App.jsx
    │   ├── api/client.js          # fetch wrapper for the backend
    │   ├── components/
    │   │   ├── RaceResultsTable.jsx
    │   │   └── LapTimeChart.jsx   # Recharts line chart
    │   ├── pages/Home.jsx         # Season/race picker, driver selection, chart toggle
    │   └── utils/
    │       ├── time.js            # "1:32.456" -> seconds
    │       └── gapToLeader.js     # cumulative time -> gap to leader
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
(If you use conda, `conda create -n f1-dashboard python=3.12` and `conda activate f1-dashboard` work in place of the venv lines.)

API docs will be live at `http://localhost:8000/docs`.

### Frontend
```bash
cd frontend
npm install
npm run dev
```
The app runs at the address Vite prints, usually `http://localhost:5173`.

### Troubleshooting
- **Race dropdown is empty / CORS error in the console:** the port in `backend/.env` (`FRONTEND_ORIGIN`) must match the port Vite printed. Update it and restart the backend.
- **`Address already in use` on port 8000:** an old backend process is still running. Find it with `lsof -i :8000` and stop it with `kill -9 <PID>`.

## Roadmap
- [x] Season schedule and race results from Jolpica-F1
- [x] Driver standings endpoint
- [x] Lap time comparison chart
- [x] Gap-to-leader chart
- [ ] **Tire stint visualization:** who pitted when, and on what compound
- [ ] **Driver/team comparison view:** head-to-head across a season
- [ ] **Result caching:** write fetched results into `cached_race_results` (model already scaffolded in `models.py`) so repeat queries hit the DB, not the API
- [ ] **Deploy:** frontend on Vercel, backend + Postgres on Render/Railway
- [ ] Stretch: "what-if" pit strategy simulator using historical undercut/overcut data

## Notes
- The Jolpica-F1 API is the community successor to the now-retired Ergast API, with the same data shape and active maintenance.
- Rate limit yourself when testing, and cache aggressively once the caching layer is built.
