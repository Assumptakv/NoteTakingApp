# Project 81: Note-Taking App with Tags

## Academic Information

| Item | Details |
|---|---|
| Module Title | BIT L4 Client Server Project Submission |
| Project Number | 81 |
| Project Title | Note-Taking App with Tags |
| Student Name | Assumpta Nyirambarushimana |
| Registration Number | 223016189 |
| Programme | Bachelor of Business Administration with Honours in Business Information Technology |
| Institution | University of Rwanda – College of Business and Economics |

---

## 1. Project Overview

The Note-Taking App with Tags is a web-based productivity application developed to help users create, organize, search, update and manage their personal notes.

The application allows authenticated users to manage notes and organize them using tags (categories). Each user's notes and tags are associated with their authenticated account.

The system uses a Next.js frontend, a Django REST Framework backend and Supabase for authentication and PostgreSQL database services.

## 2. Project Objectives

- Develop a web-based note-taking application.
- Allow users to register and authenticate using Supabase Auth.
- Allow users to create, view, update and delete notes.
- Organize notes using tags.
- Allow users to search notes by title and content.
- Filter notes using tags.
- Connect a Next.js frontend to a Django REST API.
- Store and manage application data using Supabase PostgreSQL.

## 3. Technologies Used

### Frontend
- Next.js 16
- React 19
- TypeScript
- Tailwind CSS 4
- Supabase JavaScript Client

### Backend
- Python
- Django 6.1.3
- Django REST Framework 3.18.3
- django-cors-headers
- Gunicorn

### Database and Authentication
- Supabase
- PostgreSQL
- Supabase Authentication

### Development Tools
- Visual Studio Code
- Git and GitHub
- npm
- Python virtual environment

## 4. System Architecture

The application follows a client-server architecture.

1. The user interacts with the Next.js frontend.
2. Supabase Authentication manages user authentication.
3. The frontend sends authenticated HTTP requests to the Django REST API.
4. Django validates the user's Supabase access token.
5. Django processes the request and communicates with the PostgreSQL database.
6. The backend returns a JSON response to the frontend.
7. The frontend displays the requested information to the user.

## 5. Database Design

The application uses three main database tables.

### Notes

Stores information about users' notes.

| Field | Description |
|---|---|
| id | Unique note identifier |
| user_id | ID of the note owner |
| title | Note title |
| body | Note content |
| created_at | Date and time the note was created |

### Tags

Stores tags used to organize notes.

| Field | Description |
|---|---|
| id | Unique tag identifier |
| user_id | ID of the tag owner |
| name | Tag name |
| created_at | Date and time the tag was created |

### Note_Tags

Connects notes and tags through a many-to-many relationship.

| Field | Description |
|---|---|
| note_id | Reference to a note |
| tag_id | Reference to a tag |

A note can have multiple tags, and a tag can be associated with multiple notes.

The Django models map to existing database tables managed through Supabase.

## 6. Application Features

- User authentication and account access.
- Dashboard displaying notes and categories.
- Create new notes.
- View individual notes.
- Update existing notes.
- Delete notes.
- Organize notes using tags.
- Search notes by title or content.
- Filter notes by tag.
- Default categories: School, Work, Personal, Projects, Business and Technology.
- Tag analytics showing the number of notes associated with each tag.
- Password reset page.
- User-specific access to notes and tags.

## 7. Backend API Endpoints

All API endpoints are prefixed with `/api/`.

| Endpoint | HTTP Method | Description |
|---|---|---|
| `/api/notes/` | GET | Retrieve the authenticated user's notes |
| `/api/notes/` | POST | Create a new note |
| `/api/notes/<id>/` | GET | Retrieve one note |
| `/api/notes/<id>/` | PATCH | Update a note |
| `/api/notes/<id>/` | DELETE | Delete a note |
| `/api/tags/` | GET | Retrieve the user's tags |
| `/api/tags/` | POST | Create a new tag |
| `/api/analytics/tags/` | GET | Retrieve tag usage statistics |

### API Request Examples

**Retrieve notes**

`GET /api/notes/`

Optional query parameters:
- `search` – searches note titles and content.
- `tag` – filters notes by tag name.

**Create a note**

`POST /api/notes/`

Example JSON body:

```json
{
  "title": "My First Note",
  "body": "This is my first note.",
  "tag_ids": [1]
}
```

**Create a tag**

`POST /api/tags/`

Example JSON body:

```json
{
  "name": "Research"
}
```

### API Validation and Error Handling

The backend includes validation for required note titles and content, invalid tag selections and duplicate tags.

- `200 OK` – request completed successfully.
- `201 Created` – a note or tag was created.
- `400 Bad Request` – invalid input or duplicate tag.
- `404 Not Found` – requested note does not exist or does not belong to the authenticated user.

## 8. Authentication and Security

Supabase Auth is used for user authentication.

The frontend obtains the user's authentication session and sends the access token with API requests using the Bearer authorization header.

The Django backend validates the token and identifies the authenticated user before processing requests.

Notes and tags are filtered using the authenticated user's ID to prevent users from accessing other users' records.

Secret keys and database credentials must be stored in environment variables and must not be committed to GitHub.

## 9. Installation and Setup

### Prerequisites

Install the following:
- Python
- Node.js and npm
- Git
- A Supabase project

### Clone the Repository

```bash
git clone https://github.com/Assumptakv/NoteTakingApp.git
cd NoteTakingApp
```

### Backend Setup

Create and activate a Python virtual environment.

On Windows PowerShell:

```powershell
python -m venv venv
.\venv\Scripts\Activate.ps1
```

Install backend dependencies:

```powershell
pip install -r requirements.txt
```

Configure the backend environment variables in a local `.env` file:

```env
DJANGO_SECRET_KEY=your_django_secret_key
DEBUG=True
DB_HOST=your_database_host
DB_NAME=your_database_name
DB_USER=your_database_user
DB_PASSWORD=your_database_password
DB_PORT=your_database_port
SUPABASE_URL=your_supabase_project_url
SUPABASE_PUBLISHABLE_KEY=your_supabase_publishable_key
```

Run the Django development server:

```powershell
python manage.py runserver
```

The local backend address is:

`http://127.0.0.1:8000/`

### Frontend Setup

Open another terminal and navigate to the frontend directory:

```powershell
cd frontend
npm install
```

Create a local `.env.local` file in the frontend directory:

```env
NEXT_PUBLIC_API_URL=http://127.0.0.1:8000
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=your_supabase_publishable_key
```

Start the frontend development server:

```powershell
npm run dev
```

Open:

`http://localhost:3000/`

Replace all example environment values with your own Supabase and database configuration. Never publish real credentials.

## 10. Testing

The application can be tested by:

1. Registering or logging in with a user account.
2. Creating a new note.
3. Viewing the saved note.
4. Updating the note title or content.
5. Adding tags to a note.
6. Searching for a note by title or content.
7. Filtering notes using a tag.
8. Attempting to create a duplicate tag.
9. Deleting a note.
10. Checking that one user cannot access another user's notes.

### Example API Tests

The following examples use cURL. Replace `YOUR_ACCESS_TOKEN` with a valid Supabase access token.

**Test 1: Successful request**

```bash
curl -X GET http://127.0.0.1:8000/api/notes/ \
-H "Authorization: Bearer YOUR_ACCESS_TOKEN"
```

Expected result: `200 OK` with the authenticated user's notes.

**Test 2: Invalid note creation**

```bash
curl -X POST http://127.0.0.1:8000/api/notes/ \
-H "Authorization: Bearer YOUR_ACCESS_TOKEN" \
-H "Content-Type: application/json" \
-d '{"title":"","body":"Test content","tag_ids":[]}'
```

Expected result: `400 Bad Request` because the note title is required.

**Test 3: Duplicate tag creation**

First create a tag named `Research`. Then submit the same tag name again:

```bash
curl -X POST http://127.0.0.1:8000/api/tags/ \
-H "Authorization: Bearer YOUR_ACCESS_TOKEN" \
-H "Content-Type: application/json" \
-d '{"name":"Research"}'
```

Expected result on the duplicate request: `400 Bad Request` with a duplicate-tag error.

## 11. Request Flow When Saving a Note

1. The user enters the note title and content in the frontend.
2. The user selects the tags to associate with the note.
3. The frontend sends a POST request to `/api/notes/`.
4. The request includes the Supabase access token in the Authorization header.
5. Django validates the user's identity.
6. Django validates the note details and selected tags.
7. The backend saves the note and its tag relationships in a database transaction.
8. The backend returns the saved note as JSON with HTTP status `201 Created`.
9. The frontend updates the dashboard to display the new note.

## 12. Project Scope and Further Improvements

Potential improvements and additional assessment areas include:

- PostgreSQL full-text search.
- Configurable API pagination.
- Sorting options for notes.
- Expanded automated API testing.
- Further validation of database constraints and relationships.

These areas should be verified against the final assessment requirements before being presented as completed features.

## 13. Author Information

**Developed by:** Assumpta Nyirambarushimana

**Registration Number:** 223016189

**Programme:** Bachelor of Business Administration with Honours in Business Information Technology

**Institution:** University of Rwanda – College of Business and Economics

**Module:** BIT L4 Client Server Project Submission

**Assigned Project:** Project 81 – Note-Taking App with Tags

---

*Academic project developed for the BIT L4 Client Server Project Submission.*
