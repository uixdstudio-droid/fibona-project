# Admin Settings Troubleshooting

This checklist explains how to get the Settings page working end-to-end and what to do when the API is unavailable. Follow the steps in order whenever the admin panel cannot load `GET /api/v1/admin/settings`.

## 1. Start the backend API

```bash
cd backend
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload
```

The API must be listening on `http://localhost:8000`. If you prefer Docker, run:

```bash
docker-compose up backend
```

You can confirm the service is alive at <http://localhost:8000/health>.

## 2. Seed default site settings (one-time)

If `site_settings` is empty the first admin request creates defaults automatically, but you can seed everything up front:

```bash
cd backend
python seed_data.py
```

This script inserts the default settings row and creates admin/editor/viewer users. The admin credentials are:

- Email: `admin@fibona.com`
- Password: `admin123`

## 3. Configure the admin frontend API base URL

Create a `.env` file in the `admin/` directory (or use your deployment environment variables) with:

```
VITE_API_BASE_URL=http://localhost:8000/api
```

The local Vite dev server already defaults to this value, but setting it explicitly avoids surprises and works for preview deployments.

Restart the admin dev server after updating environment variables.

## 4. Authenticate as an ADMIN

The admin settings endpoint requires an ADMIN JWT. From the login page:

1. Sign in with `admin@fibona.com` / `admin123`.
2. The app stores the access/refresh tokens in `localStorage`.
3. Reload `/panel/settings` — the request now hits `http://localhost:8000/api/v1/admin/settings`.

If you see a `401` response, the token is missing or expired. Log in again.

## 5. Understand fallback behaviour

When the API is unreachable (404 or network error), the admin UI loads `admin/src/mocks/siteSettings.ts` so the form can render. This is intended for offline preview only — changes you save while offline **will not** persist.

You’ll see a single warning in the console:

```
[Settings] Failed to fetch settings { status: 404, message: '...' }
```

This is normal when the backend is down. Once the API is back online, refresh the page to load real data.

## Quick Debug Checklist

- ✅ Backend running on `http://localhost:8000` (`/health` returns `{"status": "healthy"}`).
- ✅ Admin `.env` has `VITE_API_BASE_URL`.
- ✅ Logged in with ADMIN credentials (check `localStorage.access_token`).
- ✅ Console shows 200 for `GET /api/v1/admin/settings`.
- ⚠️ If still failing, check backend logs — authentication errors and schema validation issues are reported there.
