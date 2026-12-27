
# Student Management REST API

### CSEC-ASTU Bootcamp | Backend Development

A RESTful API developed using Node.js and Express.js
to manage university student records.

## Features

- Create students
- Retrieve all students
- Retrieve a student by ID
- Update student information
- Partially update student information
- Delete students
- Input validation
- Error handling
- JSON responses

## Technologies

- Node.js
- Express.js
- JavaScript
- Git and GitHub

## Student ID Format

UGR/34342/19

## Installation

Clone the repository:

git clone YOUR_REPOSITORY_URL

Navigate to the project:

cd student-management-api

Install dependencies:

npm install

Start development server:

npm run dev

## API Base URL

http://localhost:3000/api/students

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/students | Create student |
| GET | /api/students | Get all students |
| GET | /api/students/:id | Get student |
| PUT | /api/students/:id | Update student |
| PATCH | /api/students/:id | Partial update |
| DELETE | /api/students/:id | Delete student |

Note: Encode forward slashes in student IDs
when using them in URL parameters.

## Example Student

{
  "id": "UGR/34342/19",
  "name": "Abebe Kebede",
  "email": "abebe@gmail.com",
  "department": "Computer Science"
}

## Data Storage

This version uses an in-memory JavaScript array.
Data resets when the server restarts.

## Author

CSEC-ASTU Bootcamp Student
