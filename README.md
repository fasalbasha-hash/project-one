# Login/Logout (React + Node.js)

Full-stack starter with:
- **Server**: Express, JWT (httpOnly cookie), SQLite (better-sqlite3)
- **Client**: React + Vite + react-router

## Quickstart (Windows / VS Code)
1. Extract the ZIP.
2. Open the extracted folder in **VS Code**.
3. In VS Code terminal (split into two):
   - **Server**:
     ```bash
     cd server
     npm i
     copy .env.example .env
     npm run dev
     ```
   - **Client**:
     ```bash
     cd client
     npm i
     copy .env.example .env
     npm run dev
     ```
4. Visit http://localhost:5173 (frontend). Server runs on http://localhost:4000.

### Fix common Windows port issue (EADDRINUSE)
If 4000 is in use:
```powershell
netstat -ano | findstr :4000
taskkill /PID <pid> /F
```
Then start the server again.

## Notes
- Authentication uses JWT stored in an **httpOnly cookie** (secure=false for local dev).
- Change `JWT_SECRET` in `server/.env` for production.
- The SQLite DB file is `server/data.sqlite` (auto-created).
