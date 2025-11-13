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

2.  **Configure the backend environment:**
    Create and update the `.env` file for the backend.
    ```bash
    # Use the example file as a template
    cp backend/.env.example backend/.env

    # Now, open backend/.env and add your own JWT_SECRET
    # Example:
    DATABASE_URL=mongodb://admin:password@mongo:27017/notes_db?authSource=admin
    JWT_SECRET=a-very-strong-and-secret-key-that-you-make-up
    ```

3.  **Build and run the containers:**
    ```bash
    docker-compose up --build
    ```

4.  **You're all set!**
    -   **Frontend**: [http://localhost:3000](http://localhost:3000)
    -   **API Docs**: [http://localhost:8000/docs](http://localhost:8000/docs)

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

-   `GET /api/notes` - Get all notes for the logged-in user.
-   `POST /api/notes` - Create a new note.
-   `PUT /api/notes/{note_id}` - Update an existing note.
-   `DELETE /api/notes/{note_id}` - Delete a note.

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


