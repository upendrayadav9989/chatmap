# ChaatMap — Street-Food Discovery & Community Hygiene Platform

ChaatMap helps people discover Hyderabad street-food locations, explore food trails, compare community hygiene observations, and submit structured reviews. This student project now includes a Flask REST API and SQLite relational database in addition to its responsive HTML/CSS/JavaScript interface.

## Run the full-stack project (recommended)

1. Install Python 3.10 or newer.
2. Open a terminal in this folder.
3. Create and activate a virtual environment: `python -m venv .venv` then activate it for your operating system.
4. Install dependencies: `pip install -r requirements.txt`.
5. Set a private session secret before running (PowerShell: `$env:CHAATMAP_SECRET="replace-with-a-long-random-secret"`; macOS/Linux: `export CHAATMAP_SECRET="replace-with-a-long-random-secret"`).
6. Start the server: `python app.py`.
7. Open `http://127.0.0.1:5000` in your browser.

The SQLite database (`chaatmap.db`) is created automatically and is intentionally excluded from source control. The app seeds 20 clearly identified demonstration listings on first run. Reviews are stored centrally in SQLite and require a signed-in account.

## Run automated tests

With the virtual environment active and dependencies installed, run: `python -m unittest discover -s tests -v`. Tests cover API health, seeded data, password hashing, duplicate registration, invalid login, authentication-required reviews, input validation, review persistence, and duplicate-review prevention.

## Features

- Search by stall name, neighbourhood, and food speciality.
- Filter and sort listings.
- Leaflet map with OpenStreetMap tiles and a fallback link list.
- Curated food trails.
- Weighted hygiene index: water 40%, covered food 25%, gloves/headgear 20%, surroundings 15%.
- Community reviews with one review per account per vendor.
- Server-side registration/login using Werkzeug password hashing and HTTP-only, SameSite session cookies.
- SQLite foreign keys, unique constraints, validation, and indexes.
- Responsive interface, accessible labels, and keyboard interactions.

## Architecture

`Browser (HTML/CSS/JS) → Flask REST API → service validation/authentication → SQLite database`

| Component | Responsibility |
|---|---|
| `index.html` / `htmlproject.html` | Main discovery interface |
| `htmlproject.css` | Responsive styling |
| `script.js` | Search, filters, map, trails, review UI and API integration |
| `login.html` / `login.css` / `login.js` | Account interface and API authentication |
| `app.py` | REST endpoints, server-side validation, authentication, database access |
| `chaatmap.db` | Runtime relational database, generated automatically |
| `tests/test_api.py` | Automated API and security regression tests |
| `requirements.txt` | Python dependencies |

## API endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/health` | Service health check |
| GET | `/api/vendors` | List vendors and aggregate hygiene observations |
| POST | `/api/register` | Validate and create an account |
| POST | `/api/login` | Authenticate and create a session |
| POST | `/api/logout` | End the current session |
| GET | `/api/me` | Return the signed-in account |
| POST | `/api/vendors/<id>/verification` | Submit a 14-digit FSSAI number for manual review |
| POST | `/api/admin/verification/<request_id>/decision` | Admin-only approve/reject decision via `CHAATMAP_ADMIN_TOKEN` |
| GET | `/api/reviews` | List community reviews |
| POST | `/api/reviews` | Create an authenticated, validated review |

## Trust, safety and data accuracy

- Vendor names, coordinates, prices, hours, and initial hygiene values are sample/demo data and are not live-verified business records.
- FSSAI status is deliberately shown as **unverified** until an actual licence check and evidence workflow is completed. Vendor accounts can submit a 14-digit licence number for manual review; only an administrator using the configured admin token can approve it. This is a manual workflow, not a live FSSAI API integration. Do not interpret community scores as official food-safety certification.
- Passwords are hashed on the server; plain-text passwords are not stored. The browser no longer simulates account creation.
- Reviews are shared through the database, require authentication, validate all four scores server-side, and prevent duplicate reviews by the same account for the same vendor.
- Google login, OTP, and email password reset are not configured; their interface controls explain that limitation rather than pretending to authenticate.
- Before public deployment, use HTTPS, set a strong secret via environment variable, configure secure cookies, add rate limiting and email verification, implement moderation/appeals, and back up the database.

## Offline preview

If opened directly as a file, the front end can display its bundled demonstration data, but API-backed accounts and shared reviews require running the Flask server. Internet access is needed for hosted Leaflet assets, map tiles, and external fonts.
