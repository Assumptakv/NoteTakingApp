# Note-Taking App with Tags

A web application for creating, managing, searching and organizing personal notes using tags.

## Academic Information

| Item | Details |
|---|---|
| Module |Programming with Client/Server Technology |
| Project Number | 81 |
| Project Title | Note-Taking App with Tags |
| Student | Assumpta Nyirambarushimana |
| Registration Number | 223016189 |
| Programme | Bachelor of Business Administration with Honours in Business Information Technology |
| Institution | University of Rwanda – College of Business and Economics |

## Technologies Used

- Frontend: Next.js, React, TypeScript and Tailwind CSS
- Backend: Python, Django and Django REST Framework
- Database: Supabase PostgreSQL
- Authentication: Supabase Auth
- Version Control: Git and GitHub

## Main Features

- User registration and login.
- Create, view, edit and delete notes.
- Organize notes using tags.
- Search notes by title or content.
- Filter notes by tag.
- View tag statistics.
- Keep users' notes and tags separate.

## System Architecture

1. Next.js provides the user interface.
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

### Backend

Create and activate a virtual environment:

```bash
python -m venv venv
```

On Windows:

```powershell
.\venv\Scripts\Activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Start the backend:

```bash
python manage.py runserver
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

Configure the required environment variables in the appropriate `.env` files. Never publish secret keys or passwords.

## Testing

The API can be tested using Postman or cURL. Example tests include:

- Retrieving notes with a valid authentication token.
- Submitting invalid note data and checking the validation response.
- Creating a duplicate tag and checking that the API rejects it.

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
