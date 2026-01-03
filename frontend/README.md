# 📋 Task Tracker - MERN Stack

A full-stack task management application built with MongoDB, Express.js, React.js, and Node.js.

## ✨ Features

- ✅ Create, Read, Update, Delete tasks
- 🎯 Set priority levels (Low, Medium, High)
- 📅 Track due dates
- ✔️ Mark tasks as Pending or Completed
- 📱 Fully responsive design
- ⚡ Real-time updates without page reload

## 🛠️ Tech Stack

**Frontend:** React.js, Custom CSS  
**Backend:** Node.js, Express.js  
**Database:** MongoDB with Mongoose

## 🚀 Quick Start

### Prerequisites
- Node.js (v14+)
- MongoDB (v4.4+)

### Installation

1. **Start MongoDB**
```bash
# Windows
net start MongoDB
```

2. **Backend Setup**
```bash
cd backend
npm install
npm start
```
Server runs on `http://localhost:5000`

3. **Frontend Setup**
```bash
cd frontend
npm install
npm start
```
App opens at `http://localhost:3000`

## 📁 Project Structure
```
tasktracker/
├── backend/
│   ├── server.js
│   └── package.json
└── frontend/
    ├── src/
    │   ├── App.js
    │   ├── App.css
    │   ├── index.js
    │   └── index.css
    └── package.json
```

## 🔌 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/tasks` | Get all tasks |
| POST | `/api/tasks` | Create task |
| PUT | `/api/tasks/:id` | Update task |
| DELETE | `/api/tasks/:id` | Delete task |

## 🐛 Troubleshooting

**MongoDB not connecting?**
```bash
# Check if MongoDB is running
net start MongoDB  # Windows
```