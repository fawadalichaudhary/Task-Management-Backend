# Task Management API Docs

Base URL: `http://localhost:3000`

All request and response bodies are JSON. Include `Content-Type: application/json` on all `POST` and `PUT` requests.

---

## Full Data Dump

### `GET /`

Returns all projects with their nested tasks.

**Response `200`**
```json
[
  {
    "id": 1,
    "name": "Task Management Dashboard",
    "tasks": [
      {
        "id": 1,
        "projectId": 1,
        "title": "Design UI",
        "description": "Create dashboard layout",
        "duedate": "2026-04-22",
        "status": "todo"
      }
    ]
  }
]
```

---

## Projects

### `GET /projects`

Returns all projects (without nested tasks).

**Response `200`**
```json
[
  { "id": 1, "name": "Task Management Dashboard" },
  { "id": 2, "name": "Mobile App Redesign" }
]
```

---

### `POST /projects`

Creates a new project.

**Request Body**
| Field  | Type   | Required | Description      |
|--------|--------|----------|------------------|
| `name` | string | ✅       | Name of project  |

```json
{
  "name": "New Project"
}
```

**Response `201`**
```json
{
  "id": 3,
  "name": "New Project"
}
```

**Response `400`** — missing `name`
```json
{ "error": "name is required" }
```

---

### `PUT /projects/:id`

Updates an existing project's name.

**URL Params**
| Param | Type    | Description |
|-------|---------|-------------|
| `id`  | integer | Project ID  |

**Request Body**
| Field  | Type   | Required | Description          |
|--------|--------|----------|----------------------|
| `name` | string | ✅       | New name of project  |

```json
{
  "name": "Renamed Project"
}
```

**Response `200`**
```json
{
  "id": 3,
  "name": "Renamed Project"
}
```

**Response `404`**
```json
{ "error": "Project not found" }
```

---

### `DELETE /projects/:id`

Deletes a project and **all its tasks** (cascade delete).

**URL Params**
| Param | Type    | Description |
|-------|---------|-------------|
| `id`  | integer | Project ID  |

**Response `200`**
```json
{ "message": "Project deleted", "id": 3 }
```

**Response `404`**
```json
{ "error": "Project not found" }
```

---

## Tasks

### `GET /projects/:projectId/tasks`

Returns all tasks belonging to a project.

**URL Params**
| Param       | Type    | Description |
|-------------|---------|-------------|
| `projectId` | integer | Project ID  |

**Response `200`**
```json
[
  {
    "id": 1,
    "projectId": 1,
    "title": "Design UI",
    "description": "Create dashboard layout",
    "duedate": "2026-04-22",
    "status": "todo"
  },
  {
    "id": 2,
    "projectId": 1,
    "title": "Build Components",
    "description": "Create reusable components",
    "duedate": "2026-04-23",
    "status": "in_progress"
  }
]
```

---

### `POST /projects/:projectId/tasks`

Creates a new task inside a project.

**URL Params**
| Param       | Type    | Description |
|-------------|---------|-------------|
| `projectId` | integer | Project ID  |

**Request Body**
| Field         | Type   | Required | Default      | Description                              |
|---------------|--------|----------|--------------|------------------------------------------|
| `title`       | string | ✅       | —            | Task title                               |
| `description` | string | ❌       | `""`         | Task description                         |
| `duedate`     | string | ✅       | —            | Due date in `YYYY-MM-DD` format          |
| `status`      | string | ❌       | `"todo"`     | One of `todo`, `in_progress`, `done`     |

```json
{
  "title": "Write Tests",
  "description": "Add unit and integration tests",
  "duedate": "2026-05-10",
  "status": "todo"
}
```

**Response `201`**
```json
{
  "id": 11,
  "projectId": 1,
  "title": "Write Tests",
  "description": "Add unit and integration tests",
  "duedate": "2026-05-10",
  "status": "todo"
}
```

**Response `400`** — missing required fields
```json
{ "error": "title and duedate are required" }
```

---

### `PUT /projects/:projectId/tasks/:taskId`

Updates a task. All fields are optional — only send what you want to change.

**URL Params**
| Param       | Type    | Description |
|-------------|---------|-------------|
| `projectId` | integer | Project ID  |
| `taskId`    | integer | Task ID     |

**Request Body** (all fields optional)
| Field         | Type   | Description                              |
|---------------|--------|------------------------------------------|
| `title`       | string | Task title                               |
| `description` | string | Task description                         |
| `duedate`     | string | Due date in `YYYY-MM-DD` format          |
| `status`      | string | One of `todo`, `in_progress`, `done`     |

```json
{
  "status": "done"
}
```

**Response `200`**
```json
{
  "id": 11,
  "projectId": 1,
  "title": "Write Tests",
  "description": "Add unit and integration tests",
  "duedate": "2026-05-10",
  "status": "done"
}
```

**Response `404`**
```json
{ "error": "Task not found" }
```

---

### `DELETE /projects/:projectId/tasks/:taskId`

Deletes a single task.

**URL Params**
| Param       | Type    | Description |
|-------------|---------|-------------|
| `projectId` | integer | Project ID  |
| `taskId`    | integer | Task ID     |

**Response `200`**
```json
{ "message": "Task deleted", "id": 11 }
```

**Response `404`**
```json
{ "error": "Task not found" }
```

---

## Status Enum

| Value         | Description       |
|---------------|-------------------|
| `todo`        | Not started yet   |
| `in_progress` | Currently active  |
| `done`        | Completed         |

---

## Quick Reference

| Method   | Endpoint                                  | Description                    |
|----------|-------------------------------------------|--------------------------------|
| `GET`    | `/`                                       | All projects with nested tasks |
| `GET`    | `/projects`                               | All projects                   |
| `POST`   | `/projects`                               | Create a project               |
| `PUT`    | `/projects/:id`                           | Update a project               |
| `DELETE` | `/projects/:id`                           | Delete a project + its tasks   |
| `GET`    | `/projects/:projectId/tasks`              | All tasks for a project        |
| `POST`   | `/projects/:projectId/tasks`              | Create a task                  |
| `PUT`    | `/projects/:projectId/tasks/:taskId`      | Update a task                  |
| `DELETE` | `/projects/:projectId/tasks/:taskId`      | Delete a task                  |
