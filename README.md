# SOM – Safety of Medicine

SOM is a prototype that demonstrates fake-medicine detection using QR codes, OCR, simple AI heuristics, and an auditable supply-chain ledger. This README lists the features, current implementation status, how to run the prototype locally, and pointers to the code that implements each feature.

## Key Features (requested)

1. Blockchain supply chain verification
	- Status: Implemented (prototype)
	- Notes: A simulated immutable timeline is available via the `medicine/track` endpoint and visualized in the Track/Blockchain page. Supply chain records are stored in `backend/models/SupplyChain.js`.

2. QR code authentication
	- Status: Implemented
	- Notes: Live camera QR scanning is implemented using `html5-qrcode` in `frontend/src/pages/ScanPage.jsx`. Frontend sends decoded `batchId` to the scan API which verifies against the database.

3. OCR-based text extraction (for rural areas)
	- Status: Implemented (server-side)
	- Notes: `tesseract.js` is used in `backend/controllers/scanController.js` to extract text and confidence from uploaded packaging images. OCR results are returned in the scan `report`.

4. AI pill image verification
	- Status: Implemented (mock)
	- Notes: A pill-analysis endpoint exists (`/api/pill-analysis`) and `frontend/src/pages/ScanPage.jsx` shows the mock AI result. Replace the mock with a trained model to make it deterministic for production.

5. Nearby hospital details
	- Status: Partial (UI placeholder)
	- Notes: SOS UI exists in the frontend; integrate a geolocation + places API (Google Places / OpenStreetMap) to fetch nearby hospitals in production.

6. SOS alert (in case of fake medicine detection)
	- Status: Implemented (demo)
	- Notes: The UI includes an SOS flow and links to emergency contacts; you can extend this to send SMS/Push alerts via Twilio/FCM.

7. Voice accessibility
	- Status: Implemented (basic)
	- Notes: `frontend/src/context/AppContext.jsx` includes a `speak()` helper using `SpeechSynthesis` for basic voice feedback. Expand with Speech Recognition for full voice control.

8. Extra medicine information
	- Status: Implemented (seeded data)
	- Notes: `backend/seed.js` creates demo medicines with manufacturer and expiry metadata shown in the Track page.

9. Manufacturer real data from CDSCO (MoHFW)
	- Status: Planned
	- Notes: For production, integrate CDSCO public datasets or APIs and map manufacturer names and licenses to our `Medicine` records. This requires data licensing and a scheduled sync job.

10. Multiple language feature
	 - Status: Implemented (EN, HI, MR)
	 - Notes: `frontend/src/context/AppContext.jsx` contains translations for English (`en`), Hindi (`hi`) and Marathi (`mr`). The UI reads the `language` value from localStorage.

11. Proper prescription of doses according to age
	 - Status: Partial (UI + static content)
	 - Notes: The UI contains dosage recommendation placeholders; you can integrate validated clinical dosing rules or drug databases to compute age-based prescriptions reliably.

## Current Prototype Implementation (short)

- Frontend: React (Vite), Tailwind CSS, Framer Motion, Html5Qrcode, Lucide icons
- Backend: Node.js, Express, Sequelize ORM, SQLite (demo), `tesseract.js` for OCR
- Authentication: JWT-based (demo users seeded)
- Uploads: `multer` (stored in `backend/uploads/`)

## How to Run the Prototype Locally

1) Backend (uses SQLite for demo)

```bash
cd backend
npm install
npm run seed    # creates demo users, medicines, supply-chain history
node server.js  # starts backend on port 5000
```

2) Frontend

```bash
cd frontend
npm install
npm run dev     # Vite dev server (usually on http://localhost:5173/ or similar)
```

Open the Vite URL printed in the terminal (e.g., `http://localhost:5173` or `http://localhost:5175`).

## Demo Data & Quick Checks

- Seeded batch IDs: `BTH-1001`, `BTH-2002`, `BTH-3003` (see `backend/seed.js`).
- Track API: `GET /api/medicine/track/:batchId` returns `medicine` and `history`.
- Scan API: `POST /api/scan` accepts either JSON `{ "batchId": "BTH-1001" }` or `multipart/form-data` with an `image` field and returns a detailed `report`.

## Where to find code (important files)

- `backend/controllers/scanController.js` — OCR + scan report logic
- `backend/controllers/medicineController.js` — add/track medicines
- `backend/models/Medicine.js`, `backend/models/SupplyChain.js`, `backend/models/User.js`
- `frontend/src/pages/ScanPage.jsx` — QR/live camera/ upload UI
- `frontend/src/pages/BlockchainPage.jsx` — manual batch lookup and timeline
- `frontend/src/context/AppContext.jsx` — API client and translations

## Next steps to productionize selected features

- Replace mock AI with a deterministic model or server-side stub for judging reproducibility.
- Integrate CDSCO or manufacturer registries and add data-sync pipelines.
- Persist scan reports and provide an admin UI for review after demos.
- Use managed DB and object storage; add TLS and secret management.

If you want, I can:
- Add CDSCO integration notes and a sample mapping script.
- Implement `/api/reports` to persist scan reports and a UI page to list them.
- Generate a PDF export of this README plus the `DEMO_RUNBOOK.md`.

---
Updated: April 18, 2026

