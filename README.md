# ShopEZ Stock Trading Platform

A full-stack MERN application for stock trading simulation with user and admin roles.

## Features
- User registration/login with JWT
- Browse/search stocks
- View stock details with charts
- Buy/sell stocks with virtual balance
- Portfolio tracking (profit/loss)
- Transaction history
- Admin dashboard (manage users, stocks, transactions)

## Tech Stack
- MongoDB, Express.js, Node.js (Backend)
- React.js, Bootstrap, Chart.js (Frontend)
- JWT, bcryptjs, Axios

## Folder Structure
```
backend/
  config/ controllers/ middleware/ models/ routes/ services/ utils/ server.js
frontend/
  src/components/ pages/ services/ context/ hooks/ App.js index.js
```

## Setup Instructions

### 1. Clone the repository
```
git clone <repo-url>
cd spopz
```

### 2. Backend Setup
```
cd backend
cp .env.example .env
npm install
npm run seed   # (optional) Seed sample stocks
npm run dev    # Start backend (nodemon)
```

### 3. Frontend Setup
```
cd ../frontend
cp .env.example .env
npm install
npm start      # Start frontend
```

### 4. Access the App
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000

## Sample Data
- Sample stocks are seeded via `npm run seed` in backend.

## Environment Variables
- See `.env.example` in both backend and frontend folders.

## License
MIT
