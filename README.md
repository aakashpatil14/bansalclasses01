# Student Enquiry App (MongoDB Atlas)

Simple 2-page app:
- Public form at `/` to collect student enquiries (includes counselling section).
- Admin page at `/admin.html` to list / view enquiries.
- Backend: Express + Mongoose (stores data in MongoDB Atlas).

Quick file list
- server.js
- package.json
- .env.example
- models/Enquiry.js
- scripts/migrate_sqlite_to_mongo.js (optional migration from SQLite)
- public/
  - index.html
  - admin.html
  - form.js
  - admin.js
  - style.css
  - logo.png (add your logo here)

Local setup
1. Copy `.env.example` to `.env` and set `MONGO_URI` (see Atlas steps below).
2. Install deps:
   npm install
3. Start:
   npm start
4. Open:
   http://localhost:3000/ (form)
   http://localhost:3000/admin.html (admin)

MongoDB Atlas setup (create free cluster)
1. Sign up / login: https://www.mongodb.com/cloud/atlas
2. Create a free cluster (M0).
3. Security → Database Access → Create a DB user (note username & password).
4. Network Access → Add IP address (for local testing add your IP or 0.0.0.0/0 for testing).
5. Connect → Choose "Connect your application" and copy the connection string (mongodb+srv://...).
6. Replace `<username>` and `<password>` and set DB name (e.g. enquiriesdb).

Set environment variable
- Local: create `.env` with:
  MONGO_URI="your-connection-string"
- On Render: add MONGO_URI in service Environment.

Deploy (recommended): Render
1. Push repo to GitHub.
2. Sign up at https://render.com and connect GitHub.
3. Create a new Web Service → select this repo.
   - Build command: npm install
   - Start command: npm start
4. Add MONGO_URI environment variable to the Render service settings.
5. Deploy — your app will be available at https://your-service.onrender.com

Optional: migrate existing SQLite (data/enquiries.db)
- Use `scripts/migrate_sqlite_to_mongo.js` to import old rows into MongoDB Atlas. Backup DB first.

Notes
- Admin endpoints are public — add authentication before production.
- Do NOT commit secrets. Use environment variables.