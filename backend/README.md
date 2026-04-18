Backend setup

1. Copy `.env.example` to `.env` and set `JWT_SECRET` (SQLite is used by default).

2. Install dependencies:

```
cd backend
npm install
```

3. Start server:

```
npm run start
```

For development with auto-reload, install `nodemon` globally or as devDependency and run:

```
npm run dev
```

The API base path is `/api` (e.g., `http://localhost:5000/api/auth/login`).
Uploads are served from `/uploads`.

Seeding mock data (SQLite default)
1. Copy `.env.example` to `.env` and ensure `JWT_SECRET` is set (optionally set `SQLITE_PATH` to change DB file location).

2. Run:

```
npm run seed
```

This will create example users (manufacturer, distributor, pharmacy, customer), three medicines, and supply-chain history entries in `backend/database.sqlite`.

Notes
- The project now uses SQLite by default for demos and the judges' presentation. To point to a different SQLite file, set `SQLITE_PATH` in `.env`.
- If you still want MySQL, you can modify `backend/config/database.js` to configure a MySQL Sequelize connection and install `mysql2`.
