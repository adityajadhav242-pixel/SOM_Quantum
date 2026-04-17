# SOM – Safety of Medicine

An AI + Blockchain-based fake medicine detection platform.

## Features

* **Authentication**: Login & Signup page with clean UI.
* **Medicine Scan**: Upload images or scan QR codes to verify authenticity.
* **Blockchain Ledger**: Simulated immutable timeline of medicine journey from manufacturer to consumer.
* **Trust Score Engine**: Provides a score (0-100) based on AI verification.
* **Dashboard**: Clean UI showing your recent scans and stats.
* **SOS Emergency**: Easily locate nearby hospitals or contact poison control.

## Tech Stack

* **Frontend**: React (Vite), Tailwind CSS v4, Framer Motion, Lucide React
* **Backend**: Node.js, Express, MongoDB
* **APIs**: Mock AI endpoints

## How to Run Locally

### 1. Backend Setup

Open a terminal and navigate to the `backend` directory:

```bash
cd backend
npm install
```

Make sure MongoDB is running on your machine (default port 27017).

Start the backend server:

```bash
node server.js
```

### 2. Frontend Setup

Open another terminal and navigate to the `frontend` directory:

```bash
cd frontend
npm install
npm run dev
```

The application should now be running on `http://localhost:5173`.

## Notes
- Ensure MongoDB is running locally at `mongodb://127.0.0.1:27017/som-db` as specified in `backend/.env`.
- The scanning API and AI verifications are mocked for the hackathon prototype.
