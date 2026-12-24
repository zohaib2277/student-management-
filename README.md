<<<<<<< HEAD
# Student Management System

Needs Node.js 18+ and a running PostgreSQL server.

## Setup
    npm install
    cp .env.example .env     # set your PostgreSQL password
    npm run db:create
    npm run db:migrate
    npm start

Open http://localhost:3000

Schema changes: add a new file in `migrations/`. `DB_SYNC=true` creates missing
tables from the model (development only; it does not alter existing tables).

## Postman
| Method | URL | Body |
|---|---|---|
| POST | http://localhost:3000/api/students | JSON below |
| GET | http://localhost:3000/api/students?search=ali | none |
| GET | http://localhost:3000/api/students/1 | none |
| PUT | http://localhost:3000/api/students/1 | JSON below (full record) |
| DELETE | http://localhost:3000/api/students/1 | none |

    {
      "name": "Ali Khan",
      "email": "ali@example.com",
      "phone": "0300-1234567",
      "age": 21,
      "course": "Computer Science"
    }

Status codes: 200 OK, 201 created, 400 invalid input, 404 not found,
409 duplicate email, 500 server error.
=======
# student-management-
>>>>>>> e84174f708790d41a6a137fca861a88e6e35cca1
