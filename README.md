# FE-Dashboard

Frontend dashboard untuk konsumsi data dari backend SSE.

## Setup
1. Install dependency:
	`npm install`
2. Copy file environment:
	`copy .env.example .env`
3. Pastikan backend Django berjalan di `http://localhost:8000` (atau ubah `VITE_BACKEND_URL` di `.env`).
4. Jalankan frontend:
	`npm run dev`

## Konfigurasi Backend
- `VITE_BACKEND_URL`: base URL backend. Default fallback di kode: `http://localhost:8000`.

## Endpoint yang dikonsumsi FE
- SSE stream: `${VITE_BACKEND_URL}/stream`
- Health check: `${VITE_BACKEND_URL}/health`