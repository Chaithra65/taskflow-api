# TaskFlow API

## Overview

TaskFlow API is a RESTful backend service built using Node.js and Express.js for task management.

This API supports CRUD operations for tasks and uses an in-memory data store. It is designed as the backend foundation for the TaskFlow application.

---

## Features

- RESTful API architecture
- Create, Read, Update, Delete tasks
- Express.js routing
- Controller-based structure
- Middleware implementation
- CORS support
- Request logging with Morgan
- Security headers using Helmet
- Custom security middleware
- JSON request/response handling
- Error handling for invalid routes

---

## Technologies Used

- Node.js
- Express.js
- CORS
- Morgan
- Helmet
- Dotenv
- Nodemon
- Thunder Client / Postman

---

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Check API status |
| GET | `/api/tasks` | Get all tasks |
| GET | `/api/tasks/:id` | Get single task |
| POST | `/api/tasks` | Create new task |
| PUT | `/api/tasks/:id` | Update task |
| DELETE | `/api/tasks/:id` | Delete task |

---

## Sample Request Body

### POST `/api/tasks`

```json
{
  "text": "Learn Express API"
}
### PUT `/api/tasks/1`

```json
{
  "completed": true
}
```