# NotesApp - Full Stack Note Taking Application

A modern, secure note-taking application built with Next.js, FastAPI, MongoDB, and Docker.

## Stack

- **Frontend**: Next.js 15, Tailwind CSS, Zustand, Axios
- **Backend**: FastAPI, MongoDB, PyJWT, Bcrypt
- **Database**: MongoDB
- **DevOps**: Docker, Docker Compose

## Features

- User authentication with JWT tokens
- Create, read, update, and delete notes
- Secure password hashing with bcrypt
- Responsive design with Tailwind CSS
- Real-time state management with Zustand
- Complete CRUD operations for notes

## Prerequisites

- Docker and Docker Compose installed
- Git for version control

## Local Setup

1. Clone the repository:
\`\`\`bash
git clone <your-repo-url>
cd notes-app
\`\`\`

2. Create environment files:
\`\`\`bash
cp backend/.env.example backend/.env
\`\`\`

3. Update `backend/.env` with your JWT_SECRET:
\`\`\`
DATABASE_URL=mongodb://admin:password@mongo:27017/notes_db?authSource=admin
JWT_SECRET=your_very_secure_secret_key_here
DEBUG=False
\`\`\`

4. Start the application:
\`\`\`bash
docker-compose up --build
\`\`\`

5. Access the application:
- Frontend: http://localhost:3000
- API: http://localhost:8000
- API Docs: http://localhost:8000/docs

## Development

### Frontend Development
\`\`\`bash
cd frontend
npm install
npm run dev
\`\`\`

### Backend Development
\`\`\`bash
cd backend
pip install -r requirements.txt
uvicorn app.main:app --reload
\`\`\`

## Project Structure

\`\`\`
notes-app/
├── backend/
│   ├── app/
│   │   ├── api/routes/
│   │   │   ├── auth.py
│   │   │   └── notes.py
│   │   ├── core/
│   │   │   ├── config.py
│   │   │   └── security.py
│   │   ├── db/
│   │   │   └── mongo.py
│   │   ├── models/
│   │   │   └── schemas.py
│   │   └── main.py
│   ├── Dockerfile
│   ├── requirements.txt
│   └── .env.example
├── app/
│   ├── (auth)/
│   ├── (app)/
│   └── layout.tsx
├── components/
│   ├── auth/
│   ├── notes/
│   └── layout/
├── lib/
│   ├── api/
│   └── store.ts
├── docker-compose.yml
├── Dockerfile
└── README.md
\`\`\`

## Database Schema

### Users Collection
- `_id`: UUID
- `username`: String
- `email`: String (unique)
- `password`: String (hashed)
- `created_on`: DateTime
- `last_update`: DateTime

### Notes Collection
- `_id`: UUID
- `user_id`: UUID (reference to user)
- `note_title`: String
- `note_content`: String
- `created_on`: DateTime
- `last_update`: DateTime

## API Endpoints

### Authentication
- `POST /api/auth/signup` - Register new user
- `POST /api/auth/signin` - Sign in existing user

### Notes
- `GET /api/notes` - Get all user notes
- `POST /api/notes` - Create new note
- `PUT /api/notes/{note_id}` - Update note
- `DELETE /api/notes/{note_id}` - Delete note

## Security

- JWT-based authentication
- Bcrypt password hashing
- CORS configuration
- MongoDB connection security
- Environment variable protection

## Performance Optimizations

- Code splitting in frontend with Next.js
- Reusable React components
- Efficient state management with Zustand
- Async/await pattern in backend
- MongoDB indexing ready
- Client-side caching

## Design Decisions

1. **Zustand for State Management**: Lightweight alternative to Redux with built-in persistence
2. **FastAPI**: Modern Python framework with automatic API documentation
3. **MongoDB**: NoSQL database for flexible schema and easy scaling
4. **Tailwind CSS**: Utility-first CSS for rapid UI development
5. **JWT Authentication**: Stateless authentication suitable for modern web apps

## License

MIT
