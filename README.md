# Campus Event Registration System

Full Stack Development MT2 practical project built with React (Vite), Node.js, Express, MongoDB and Mongoose.

## Features
- Dashboard with live event and registration counts
- Create, list, search and delete events
- Register students for events
- Prevent duplicate registration for the same event
- Check event existence and participant capacity
- View registrations with populated event details
- Responsive interface

## Folder structure
```text
fsd3-mt2/
├── frontend/
└── backend/
```

## Requirements
- Node.js 18+
- MongoDB local installation or MongoDB Atlas database

## 1. Configure backend
Open a terminal in `backend`:

```bash
npm install
```

Copy `.env.example` to `.env` and set your MongoDB connection string.

Windows PowerShell:
```powershell
Copy-Item .env.example .env
```

Mac/Linux:
```bash
cp .env.example .env
```

Example backend `.env`:
```env
PORT=5000
MONGO_URI=mongodb+srv://YOUR_USERNAME:YOUR_PASSWORD@YOUR_CLUSTER/CampusEventDB
CLIENT_URL=http://localhost:5173
```

Start backend:
```bash
npm run dev
```

Health check: http://localhost:5000/api/health

## 2. Configure frontend
Open another terminal in `frontend`:

```bash
npm install
```

Copy `.env.example` to `.env`:

Windows PowerShell:
```powershell
Copy-Item .env.example .env
```

Mac/Linux:
```bash
cp .env.example .env
```

Set:
```env
VITE_API_URL=http://localhost:5000/api
```

Start frontend:
```bash
npm run dev
```

Open the URL printed by Vite, usually http://localhost:5173.

## 3. API endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/health` | Check server |
| POST | `/api/events` | Create event |
| GET | `/api/events` | List events |
| DELETE | `/api/events/:id` | Delete event |
| POST | `/api/registrations` | Register student |
| GET | `/api/registrations` | List registrations |

### Example event JSON
```json
{
  "title": "React Workshop",
  "description": "Hands-on React session",
  "category": "Workshop",
  "venue": "Seminar Hall",
  "eventDate": "2027-01-15T10:00:00.000Z",
  "maxParticipants": 50
}
```

### Example registration JSON
```json
{
  "studentName": "Apoorva Saxena",
  "rollNumber": "YOUR_ROLL_NUMBER",
  "email": "student@example.com",
  "department": "CSE",
  "eventId": "MONGODB_EVENT_OBJECT_ID"
}
```

## 4. Render deployment
Deploy the backend as a **Web Service**:
- Root Directory: `backend`
- Build Command: `npm install`
- Start Command: `npm start`
- Environment variables: `MONGO_URI`, `CLIENT_URL` (your deployed frontend URL), `NODE_ENV=production`

Deploy the frontend as a **Static Site**:
- Root Directory: `frontend`
- Build Command: `npm install && npm run build`
- Publish Directory: `dist`
- Environment variable: `VITE_API_URL` = `https://YOUR-BACKEND.onrender.com/api`

After deployment, update backend `CLIENT_URL` to your frontend URL and redeploy if needed.

## Important submission checklist
- Replace `YOUR_ROLL_NUMBER` in the frontend footer with your actual roll number.
- Set real environment variables in local `.env` files and Render dashboard.
- Never commit `.env`, `node_modules`, or database credentials.
- Commit `.env.example` files only.
- Test all features before submitting.
