
# Campus Event Registration System

BACKEND DEPLOYMENT LINK:-- https://fsd3-mt2-bgzh.onrender.com

FRONTEND DEPLOYMENT LINK: - https://fsd3-mt2-frontend-8ha6.onrender.com

A full-stack web application that allows students to explore campus events and register for them. It also provides an interface to manage events and registrations.

## Features

- Dashboard to view event and registration statistics.
- Add and view campus events.
- Search events.
- Delete events.
- Student registration for events.
- Prevent duplicate registrations.
- Store events and registrations in MongoDB.
- Responsive React user interface.

## Tech Stack

### Frontend
- React.js
- Vite
- CSS
- JavaScript

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose

## Project Structure

```text
fsd3-mt2/
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
│
├── .gitignore
└── README.md
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/Apoorvasaxena1231/fsd3-mt2.git
cd fsd3-mt2
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Start the backend:

```bash
npm start
```

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
```

Create a `.env` file inside the frontend folder:

```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend:

```bash
npm run dev
```

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/health | Check server status |
| GET | /api/events | Get all events |
| POST | /api/events | Add a new event |
| DELETE | /api/events/:id | Delete an event |
| GET | /api/registrations | Get registrations |
| POST | /api/registrations | Register for an event |

## Database

MongoDB is used to store event and student registration information.

## Author

**Apoorva Saxena**

B.Tech – Computer Science and Engineering
