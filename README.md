# WellSync Team Members Management Application

A full-stack application built with React.js, Node.js, Express, and MongoDB for managing student team members.

## 🚀 Features
- **Team Landing Page**: A premium landing page with a team overview.
- **Add Members**: Form with input validation and profile image upload.
- **View Members**: A responsive card grid displaying all team members.
- **Member Details**: Detailed view for individual team members.
- **Responsive Design**: Modern UI with glassmorphism and smooth animations.

## 🛠️ Technologies
- **Frontend**: React.js, Framer Motion, Axios, FontAwesome.
- **Backend**: Node.js, Express, Multer (for image uploads), Mongoose.
- **Database**: MongoDB.

## 📦 Installation & Setup

### Prerequisites
- Node.js installed.
- MongoDB running locally or on MongoDB Atlas.

### 1. Clone the repository
```bash
git clone <repository-url>
cd WELLSYNC
```

### 2. Backend Setup
```bash
cd backend
npm install
```
Create a `.env` file in the `backend` directory:
```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/smart_health_advisor
```
Start the backend:
```bash
npm run dev
```

### 3. Frontend Setup
```bash
cd ../frontend
npm install
npm start
```

## 🌐 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/members` | Add a new member (form-data with image) |
| GET | `/api/members` | Fetch all members |
| GET | `/api/members/:id` | Fetch a single member by ID |

## 📁 Project Structure
```
WELLSYNC/
├── backend/
│   ├── src/
│   │   ├── models/
│   │   ├── routes/
│   │   └── ...
│   ├── uploads/          # Profile images stored here
│   └── server.js
├── frontend/
│   ├── src/
│   │   ├── pages/        # HomePage, AddMember, ViewMembers, MemberDetails
│   │   ├── components/
│   │   └── ...
│   └── App.js
└── README.md
```
