SOM - Demo Script & Runbook for Judges

Overview

This runbook describes a short demo script to show the SOM (Secure Optical Medicine) app features to judges using the local demo environment (SQLite). It includes setup, step-by-step actions, expected results, troubleshooting, and timings. Designed for a 6-8 minute live demo.

Prerequisites (on demo machine)
- Node.js 16+ installed
- Chrome or Edge browser
- Repo already cloned and dependencies installed (we include commands below)
- Camera available (for live QR scan demo) or use the on-screen sample QR

Quick start commands (run in two terminals)

# Backend
```bash
cd backend
npm install
npm run seed    # creates demo users, medicines, and supply-chain history
node server.js  # starts backend on port 5000
```

# Frontend
```bash
cd frontend
npm install
npm run dev     # Vite dev server (usually on http://localhost:5173/ or similar)
```

Demo flow (6-8 minutes)

1) Opening / Intro (15s)
- Open http://localhost:5173/ (or the Vite URL shown).
- Briefly explain: "SOM verifies medicines using QR/OCR/AI + immutable supply ledger. I'll show QR scanning, OCR verification, manual batch lookup, and pill analysis."

2) Login (20s — optional)
- Click Login and use d emo accounts (Password for all: `password123`):
    - **Customer**: `alice@customer.com`
    - **Manufacturer**: `manufacturer@manufacturer.com`
    - **Distributor**: `distributor@distributor.com`
    - **Pharmacy**: `pharmacy@pharmacy.com`
- Explain that authenticated roles exist to update medicine status in the supply chain.

3) Track by Batch ID (45s)
- Navigate to the Track page.
- In the top control, type `BTH-1001` and press Enter or click the arrow.
- Expected: A card appears with `Paracetamol 500mg`, trustScore ~98, and a timeline of manufacturer→distributor→pharmacy.
- Show the Debug toggle if judges ask for the raw API response.

4) Live QR Scan (60s)
- Go to the Scan page.
- Click "Show Sample QR" to display an on-screen QR encoding `BTH-1001`.
- Click "Live QR" (allow camera) and point the camera at the on-screen QR.
- Expected: The camera reads the QR and the app displays a verification report (status, trustScore, AI match, OCR summary).
- Use "Download Report" to save JSON demonstrating what would be recorded.

5) Upload Image / OCR (45s)
- Click "Box Upload" and upload a packaging image (or reuse sample image in the repo if available).
- Click "Run Box Verification".
- Expected: Backend uses Tesseract OCR and returns `ocrExtractedText` and confidence; trust score computed combining OCR, AI match, and supply chain.

6) Pill Analysis (45s)
- Switch to "Pill Analysis", upload a pill photo.
- Click "Run AI Pill Analysis".
- Expected: The mock AI returns `matchPercentage`, detected shape/color, risk level, and recommendation text.

7) Admin Flow (optional, 40s)
- If you want to demo adding a medicine: login as `manufacturer@example.com` (seeded) and use the Add Medicine form to create `BTH-9000`, then update stages as Distributor/Pharmacy roles.
- Demonstrate the ledger updates (timeline).

Expected outcomes
- Manual batch lookup: GET `/api/medicine/track/:batchId` returns `medicine` and `history`.
- QR scan (JSON): POST `/api/scan` with `{ batchId }` returns a detailed `report` including `status`, `trustScore`, `aiMatch`, `ocrExtractedText`, `recommendation`.
- Image uploads: POST `/api/scan` with `multipart/form-data` `image` triggers OCR and returns metadata.

Troubleshooting (common issues & fixes)
- Camera not working: ensure the page is served over HTTPS or use `localhost` (browsers allow camera on localhost). Use the on-screen sample QR if camera access is not available.
- Port conflicts: Vite may run on 5173/5174/5175. Use the port Vite prints in the terminal.
- Backend not reachable: ensure `node server.js` is running in the `backend` folder and the `server` log shows "Server running on port 5000".
- Missing seed data: run `npm run seed` again in `backend`.

Notes for judges
- This demo is intentionally using SQLite for reproducible, local demos. For production we'd use MySQL/Postgres and persistent object storage for uploads.
- OCR uses `tesseract.js` (client-side friendly) — for higher accuracy use cloud OCR (Google/Vision/Azure) in production.

Files changed to support demo
- Added richer scan `report` in `backend/controllers/scanController.js` (includes `ocr`, `ocrExtractedText`, `ocrConfidence`, `recommendation`).
- Frontend improvements:
  - `ScanPage.jsx`: added sample QR, manual batch entry, download report, debug toggle.
  - `BlockchainPage.jsx`: manual entry improvements + debug toggle.
  - `AppContext.jsx`: supports JSON scan payloads and Marathi translations.

Timing and script for a short 6-minute run
- 0:00–0:15: Intro
- 0:15–0:45: Track by Batch ID
- 0:45–1:45: Live QR scan (sample QR on-screen)
- 1:45–2:30: Upload image / OCR demo
- 2:30–3:15: Pill analysis
- 3:15–4:00: Admin add/update (optional)
- 4:00–5:00: Download report, explain data model, wrap up

Contact / Next steps
- If you want, I can produce a downloadable PDF runbook and a 2-minute recorded demo video.
