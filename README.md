# NoteTakingApp – Note-Taking App with Tags

A web-based application that helps users create, organize, search, and manage personal notes in one place. NoteTakingApp provides a simple interface for managing ideas, information, and tasks securely.

## Live Application

[Visit NoteTakingApp](https://notetakingapp-rw.vercel.app)

## Academic Information

| Item | Details |
|---|---|
| Module | Programming with Client/Server Technology |
| Project Number | 81 |
| Project Title | Note-Taking App with Tags |
| Student | Assumpta Nyirambarushimana |
| Registration Number | 223016189 |
| Programme | Bachelor of Business Administration with Honours in Business Information Technology |
| Institution | University of Rwanda – College of Business and Economics |

## Technologies Used

- **Frontend:** Next.js, React, TypeScript and Tailwind CSS
- **Backend:** Python, Django and Django REST Framework
- **Database:** Supabase PostgreSQL
- **Authentication:** Supabase Auth
- **Version Control:** Git and GitHub
- **Deployment:** Vercel (frontend) and Render (backend)

## Main Features

- User registration and login.
- Secure user authentication.
- Create, view, edit and delete personal notes.
- Organize notes using tags and categories.
- Search notes by title or content.
- Filter notes by tag.
- View tag statistics.
- Access a personalized dashboard.
- Choose from six visual themes.
- Keep users' notes and tags separate.

## Public Pages and Navigation

The application includes public pages that introduce users to the system:

- **Home Page:** Introduces NoteTakingApp, explains its purpose and highlights its main features.
- **About Us Page:** Provides information about the application.
- **Login:** Allows existing users to access their accounts.
- **Dashboard:** Provides authenticated users with access to their notes and application features.

## System Architecture

1. Next.js provides the frontend interface and handles user interactions.
2. Django REST Framework handles API requests and application logic.
3. Supabase PostgreSQL stores notes, tags and their relationships.
4. Supabase Auth manages user authentication.

## Database Design

The application uses three main tables:

- `notes` – stores note information and user ownership.
- `tags` – stores tag names and user ownership.
- `note_tags` – connects notes with tags.

## API Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET, POST | `/api/notes/` | List and create notes |
| GET, PATCH, DELETE | `/api/notes/<id>/` | View, update and delete a note |
| GET, POST | `/api/tags/` | List and create tags |
| GET | `/api/analytics/tags/` | View tag statistics |

API requests require authentication.

## Installation and Setup

### Prerequisites

- Python
- Node.js and npm
- Git
- A Supabase project

### Backend Setup

From the project root, create a virtual environment:

```bash
python -m venv venv
```

Activate it on Windows:

```powershell
.\venv\Scripts\Activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Start the Django development server:

```bash
python manage.py runserver
```

The backend will be available at:

`http://127.0.0.1:8000`

### Frontend Setup

Open another terminal and navigate to the frontend directory:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start the Next.js development server:

```bash
npm run dev
```

The frontend will be available at:

`http://localhost:3000`

### Environment Variables

Configure the required environment variables in the appropriate `.env` files for the frontend and backend.

Never publish secret keys, passwords or private credentials.

## Testing

The API can be tested using Postman or cURL.

Example tests include:

- Retrieving notes with a valid authentication token.
- Submitting invalid note data and checking the validation response.
- Creating a duplicate tag and checking that the API rejects it.
- Verifying that users can only access their own notes and tags.

## How Saving a Note Works

1. The user enters note details and selects tags.
2. Next.js sends an authenticated request to Django.
3. Django validates the request and checks user permissions.
4. The note and tag relationships are saved in Supabase PostgreSQL.
5. The server returns a response to the frontend.

## Author

**Assumpta Nyirambarushimana**

University of Rwanda – College of Business and Economics

Registration Number: 223016189