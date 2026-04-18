SOM - System Architecture

Overview

SOM (Secure Optical Medicine) is a demo prototype that verifies medicine authenticity using a combination of QR codes, OCR, AI heuristics, and a supply-chain ledger. The prototype is intentionally lightweight and uses SQLite for demo portability.

High-level components

- Frontend (React + Vite)
  - Live QR scanning using `html5-qrcode`.
  - Upload UI for box/pill images.
  - Pages: Landing, Scan, Blockchain/Track, Dashboard, Login.
  - Centralized API client in `frontend/src/context/AppContext.jsx`.

- Backend (Node.js + Express)
  - REST API under `/api/*`.
  - Controllers: `authController`, `medicineController`, `scanController`, `pillController`.
  - ORM: Sequelize (models in `backend/models/`) using SQLite for the demo; production can switch to MySQL/Postgres.
  - OCR: `tesseract.js` used server-side to extract text and confidence from uploaded images.
  - File uploads: `multer` to accept images at `/api/scan` and `/api/pill-analysis`.
  - Authentication: JWT tokens (issued on login) and `authMiddleware` to protect role-specific routes.

Data models

- `User` (id, name, email, passwordHash, role)
- `Medicine` (id, name, batchId unique, manufacturer, expiry, qrCode)
- `SupplyChain` (id, batchId, stage, updatedBy, timestamp)

Primary data flows

1. QR / Batch Lookup
   - Frontend sends GET `/api/medicine/track/:batchId`.
   - Backend returns `medicine` object + `history` of `SupplyChain` entries.

2. Image Scan (box)
   - Frontend submits `multipart/form-data` to POST `/api/scan` with `image`.
   - Backend stores file (uploads/), runs `tesseract.recognize()` to extract text + confidence, attempts to parse `batchId` (regex), and then looks up `medicine`.
   - Backend computes a `trustScore` combining batch verification, OCR match, AI match (mock), and supply-chain presence. Returns a `report` JSON with `ocr`, `aiMatch`, `trustScore`, and `recommendation`.

3. Live QR Scanning
   - Frontend decodes QR via camera and sends `{ batchId }` JSON to POST `/api/scan` (or directly calls track endpoint); backend responds with same `report` shape.

4. Pill Analysis
   - Frontend uploads pill image to POST `/api/pill-analysis`.
   - Backend runs a mock AI routine that returns `matchPercentage`, `properties`, `risk`, and `recommendation`.

Security & deployment notes

- Demo uses SQLite and local file uploads — suitable for local demos only.
- Production changes:
  - Use a managed DB (MySQL/Postgres), run Sequelize migrations.
  - Store uploads in durable object storage (S3/GCS) and serve through CDN.
  - Move OCR to a managed cloud OCR or run tesseract in a scalable service.
  - Secure secrets (JWT secret, DB credentials) via environment or secret manager.
  - Add rate limiting, input validation (celebrate/joi), and CSRF protections as needed.

Scaling considerations

- Offload OCR and AI tasks to background workers (e.g., a queue + worker pool) for throughput.
- Use load-balanced backend instances and a managed DB for higher availability.
- Cache public `track` results for frequently queried batch IDs.

Ports & runtime

- Backend: port `5000` (configurable via `PORT` env var).
- Frontend: Vite dev server (e.g., `5173`, 5174, 5175) during development.

Where to find code

- Frontend: `frontend/src/` (pages, components, context)
- Backend: `backend/` (controllers, models, routes, config)
- Seed script: `backend/seed.js` (creates demo users, medicines, supply chain)

Diagram (simplified)

Browser (React) --> API (Express)
  - Camera (html5-qrcode) --> POST /api/scan (JSON { batchId })
  - Upload file --> POST /api/scan (multipart)
API (scanController) --> OCR (tesseract.js) --> DB (Sequelize/SQLite)
API (medicineController.track) --> DB --> response

Contact

For architecture questions or to prepare a production migration plan, I can draft an expanded architecture diagram (Mermaid) and a migration checklist.
