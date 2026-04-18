Prototype Explanation — SOM (Secure Optical Medicine)

Purpose

This prototype demonstrates a realistic proof-of-concept for authenticating medicines using optical scanning (QR + OCR), simple AI heuristics, and a supply-chain ledger. The goal is to present an end-to-end demo that judges can run locally and validate.

Key features implemented in the prototype

- Live QR scanning via camera (Html5Qrcode) — scans on-screen or printed QR codes.
- Manual batch entry — a quick lookup path for judges to type a batch ID.
- Image upload for packaging OCR — server runs `tesseract.js` and returns extracted text + confidence.
- Combined verification report — `status`, `trustScore`, `aiMatch`, `ocrExtractedText`, `ocrConfidence`, `recommendation`.
- Pill analysis mock — analyzes pill images and returns properties and risk score for demo purposes.
- Multi-language UI: English, Hindi, Marathi (added `mr` translations).
- Downloadable JSON report for each scan.

Prototype limitations (known)

- OCR accuracy depends on image quality and `tesseract.js` limitations. For production, use cloud OCR.
- AI match is simulated (randomized) to illustrate UI flow; replace with a trained model for production.
- Data persistence in demo uses SQLite and local files; not suitable for multi-user production.

How the prototype maps to the demo runbook

- Quick commands in `DEMO_RUNBOOK.md` show how to seed data and start both servers.
- Demo script uses `BTH-1001`, `BTH-2002`, and `BTH-3003` (seeded) for examples.

Developer notes (where to look)

- `backend/controllers/scanController.js` — primary logic for OCR, batch extraction, trustScore calculation, and response shape.
- `frontend/src/pages/ScanPage.jsx` — UI for live scan, upload, batch entry, and report rendering.
- `frontend/src/pages/BlockchainPage.jsx` — manual tracker & timeline view powered by `/api/medicine/track/:batchId`.
- `frontend/src/context/AppContext.jsx` — centralized API client and language translations.

How to validate prototype behavior (quick checks)

1. Track endpoint
   - `GET /api/medicine/track/BTH-1001` should return `medicine` and `history` arrays.
2. Scan endpoint with JSON
   - `POST /api/scan` with body `{ "batchId": "BTH-1001" }` should return a `report` JSON including `status` and `trustScore`.
3. Scan endpoint with image
   - `POST /api/scan` with multipart form `image` should return `ocrExtractedText` and `ocrConfidence` when OCR succeeds.
4. Pill analysis
   - `POST /api/pill-analysis` returns a mock analysis including `matchPercentage` and `recommendation`.

Next steps to harden prototype for judges

- Persist scan reports to the DB and add a UI page to review past reports.
- Replace mock AI with a deterministic stub or a reproducible model to avoid randomness during judging.
- Add unit/integration tests for the core endpoints used in the demo runbook.

If you want, I can:
- Export these docs as PDF and include a 1-page cheat sheet.
- Add an endpoint `/api/reports` to save and list scan reports for post-demo review.
- Generate a Mermaid architecture diagram and embed it in `architecture.md`.

Which of the above should I do next?