# NotesApp 

A modern, secure, and fast note-taking application built with Next.js, FastAPI, and MongoDB. Fully containerized with Docker for a smooth setup and development experience.

## Features & Tech Stack

This project is a complete full-stack application demonstrating a modern web development workflow.

-   **Frontend**: **Next.js** with **Tailwind CSS** for the UI and **Zustand** for simple, powerful state management.
-   **Backend**: A blazing-fast API built with **FastAPI** (Python).
-   **Database**: **MongoDB** for a flexible, NoSQL data store.
-   **Authentication**: Secure user sign-up and sign-in using **JWT tokens** and `bcrypt` for password hashing.
-   **CRUD Operations**: Full Create, Read, Update, and Delete functionality for notes.
-   **DevOps**: The entire stack is containerized using **Docker & Docker Compose** for one-command setup.

## Getting Started

### Prerequisites

-   You'll need [Docker](https://www.docker.com/get-started) and [Docker Compose](https://docs.docker.com/compose/install/) installed.
-   [Git](https://git-scm.com/) for cloning the repository.

### Local Setup

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/guruparam/notes-app.git
    cd notes-app
    ```

2.  **Set `JWT_SECRET`:**
    Docker Compose reads `JWT_SECRET` from your shell or from a `.env` file in the
    repository root (next to `docker-compose.yml`), and refuses to start without it.
    `DATABASE_URL` is already set in `docker-compose.yml`, so you don't need to set it.
    ```bash
    # Either create a root .env file (it is git-ignored)...
    echo "JWT_SECRET=$(openssl rand -hex 32)" > .env

    # ...or export it in the shell you run Compose from.
    export JWT_SECRET="$(openssl rand -hex 32)"
    ```

3.  **Build and run the containers:**
    ```bash
    docker-compose up --build
    ```

4.  **You're all set!**
    -   **Frontend**: [http://localhost:3000](http://localhost:3000)
    -   **API Docs**: [http://localhost:8000/docs](http://localhost:8000/docs)

### Running the backend tests

The tests use fakes for MongoDB, so no database is needed. Use Python 3.11 (the version in `backend/Dockerfile`).

```bash
cd backend
pip install -r requirements.txt -r requirements-dev.txt
python -m pytest -q
```

## Project Structure

Here's a high-level overview of the project layout:

```
notes-app/
├── app/              # Next.js frontend application
├── backend/          # FastAPI backend application
├── components/       # Reusable React components
├── lib/              # Frontend utilities and API helpers
├── docker-compose.yml  # Defines the multi-container setup
├── Dockerfile        # Frontend Dockerfile
└── README.md
```

## API Endpoints

### Authentication

-   `POST /api/auth/signup` - Register a new user.
-   `POST /api/auth/signin` - Log in and receive a JWT.

### Notes

All notes endpoints need an `Authorization: Bearer <token>` header.

-   `GET /api/notes` - Get all notes for the logged-in user.
-   `GET /api/notes/{note_id}` - Get one of your notes. Another user's note returns 404.
-   `POST /api/notes` - Create a new note.
-   `PUT /api/notes/{note_id}` - Update an existing note.
-   `DELETE /api/notes/{note_id}` - Delete a note.

### Health

-   `GET /health` - Returns `{"status": "ok"}`. No token needed.

## 📸 Screenshots

Here's a sneak peek of the application in action.

### Authentication
| Signup Page | Login Page |
| :---: | :---: |
| ![Signup Page](screenshots/signup.png) | ![Login Page](screenshots/login.png) |

### Notes Management
| Notes Dashboard | Create Note | Edit Note |
| :---: | :---: | :---: |
| ![Notes Dashboard](screenshots/note_listing.png) | ![Create Note](screenshots/note_creation.png) | ![Edit Note](screenshots/edit_note.png) |

## 📄 License

This project is licensed under the MIT License.


