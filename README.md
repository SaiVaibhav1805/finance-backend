<<<<<<< HEAD
# Finance Dashboard Backend

A RESTful backend API for a finance dashboard system with role-based access control, built with Node.js + Express and in-memory data storage.

---

## Tech Stack

| Layer | Choice | Reason |
|---|---|---|
| Runtime | Node.js | JavaScript on the server |
| Framework | Express | Lightweight, flexible API framework |
| Auth | JWT (jsonwebtoken) | Stateless, token-based authentication |
| Passwords | bcryptjs | Secure password hashing |
| Storage | In-memory (JS arrays) | No setup required; suitable for assessment |
| IDs | uuid v4 | Universally unique identifiers |

---

## Setup & Run
```bash
# 1. Clone / download the project
cd finance-backend

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev

# OR
npm start
```

Server runs at: `http://localhost:3000`

---

## Pre-seeded Users

The server starts with three users ready to use:

| Role | Email | Password |
|---|---|---|
| Admin | admin@finance.com | admin123 |
| Analyst | analyst@finance.com | analyst123 |
| Viewer | viewer@finance.com | viewer123 |

---

## Authentication

This API uses JWT Bearer Token authentication.

**How to authenticate:**
1. Call `POST /api/auth/login` with email and password
2. Copy the `token` from the response
3. Add it to every subsequent request header:
```
Authorization: Bearer <your_token_here>
```

Tokens expire after **24 hours**.

---

## Role Permissions

| Action | Viewer | Analyst | Admin |
|---|:---:|:---:|:---:|
| Login | ✅ | ✅ | ✅ |
| View own profile | ✅ | ✅ | ✅ |
| View records | ✅ | ✅ | ✅ |
| View dashboard | ✅ | ✅ | ✅ |
| Create records | ❌ | ✅ | ✅ |
| Update records | ❌ | ❌ | ✅ |
| Delete records | ❌ | ❌ | ✅ |
| Manage users | ❌ | ❌ | ✅ |
| Create users | ❌ | ❌ | ✅ |

---

## API Reference

### Auth

#### `POST /api/auth/login`
Log in and receive a JWT token.

**Body:**
```json
{
  "email": "admin@finance.com",
  "password": "admin123"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "token": "eyJhbGciOiJIUzI1NiJ9...",
    "user": { "id": "user-1", "name": "Admin User", "role": "admin" }
  }
}
```

---

#### `GET /api/auth/me` 🔒
Get your own profile. Requires any valid token.

---

#### `POST /api/auth/register` 🔒 Admin only
Create a new user.

**Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "role": "analyst"
}
```

---

### Records

#### `GET /api/records` 🔒 All roles
List all records. Supports filters via query parameters.

| Param | Example | Description |
|---|---|---|
| type | `?type=income` | Filter by income or expense |
| category | `?category=Food` | Filter by category |
| startDate | `?startDate=2024-03-01` | Records on or after this date |
| endDate | `?endDate=2024-03-31` | Records on or before this date |
| page | `?page=2` | Page number (default: 1) |
| limit | `?limit=5` | Items per page (default: 10) |

---

#### `GET /api/records/:id` 🔒 All roles
Get a single record by ID.

---

#### `GET /api/records/categories` 🔒 All roles
Returns the fixed suggested category list.

---

#### `POST /api/records` 🔒 Admin + Analyst
Create a new financial record.

**Body:**
```json
{
  "amount": 5000,
  "type": "income",
  "category": "Salary",
  "date": "2024-03-15",
  "notes": "March salary payment"
}
```

---

#### `PATCH /api/records/:id` 🔒 Admin only
Update a record. Only include fields you want to change.

**Body:**
```json
{
  "amount": 5500,
  "notes": "Updated amount"
}
```

---

#### `DELETE /api/records/:id` 🔒 Admin only
Soft deletes a record. Hidden from all normal queries but preserved in storage for audit purposes.

---

### Users — Admin only

#### `GET /api/users`
List all users.

#### `GET /api/users/:id`
Get a single user.

#### `PATCH /api/users/:id`
Update a user's name, role, or active status.

**Body:**
```json
{
  "role": "analyst",
  "isActive": false
}
```

#### `DELETE /api/users/:id`
Deactivates a user. Preserves their record of created financial entries.

---

### Dashboard — All roles

#### `GET /api/dashboard/summary`
Returns total income, expenses, net balance, and record count.

**Response:**
```json
{
  "data": {
    "totalIncome": 58000,
    "totalExpenses": 1500,
    "netBalance": 56500,
    "totalRecords": 4
  }
}
```

#### `GET /api/dashboard/by-category`
Returns income and expense totals grouped by category.

#### `GET /api/dashboard/trends`
Returns monthly income vs expense totals.

#### `GET /api/dashboard/recent`
Returns the 5 most recently created records.

---

## Error Responses

All errors follow this format:
```json
{
  "success": false,
  "message": "Descriptive error message",
  "error": "Descriptive error message"
}
```

| Status Code | Meaning |
|---|---|
| 200 | OK |
| 201 | Created |
| 400 | Bad Request — invalid input |
| 401 | Unauthorized — not logged in |
| 403 | Forbidden — wrong role |
| 404 | Not Found |
| 409 | Conflict — duplicate email |
| 500 | Internal Server Error |

---

## Project Structure
```
finance-backend/
├── src/
│   ├── data/
│   │   └── store.js            # In-memory database with seed data
│   ├── middleware/
│   │   └── auth.js             # JWT authentication + role authorization
│   ├── routes/
│   │   ├── authRoutes.js       # /api/auth/*
│   │   ├── userRoutes.js       # /api/users/*
│   │   ├── recordRoutes.js     # /api/records/*
│   │   └── dashboardRoutes.js  # /api/dashboard/*
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── userController.js
│   │   ├── recordController.js
│   │   └── dashboardController.js
│   └── utils/
│       ├── token.js            # JWT generation and verification
│       └── response.js         # Standardized response helpers
├── .env                        # Environment variables
├── package.json
├── server.js                   # Entry point
└── README.md
```

---

## Assumptions Made

1. **Soft deletes everywhere** — Records and users are never permanently removed. Supports auditability.
2. **Flexible categories** — A fixed list is provided as suggestions but any non-empty string is accepted.
3. **Analysts cannot edit or delete** — Analysts can enter data but not modify history. Only admins can.
4. **Admins cannot deactivate themselves** — Prevents accidentally locking yourself out.
5. **In-memory storage resets on restart** — Intentional trade-off for this assessment. Seed data ensures the app is always usable.
6. **Same error for wrong email or password** — Prevents email enumeration attacks.

---

## Design Decisions

- **Separation of concerns** — Routes define paths, controllers contain logic, utils are reusable helpers.
- **Middleware chaining** — Permissions are explicit and visible directly in the route file.
- **Standardized responses** — Every response follows the same shape, easy for any frontend to consume.
- **PATCH over PUT** — Allows partial updates without requiring the full object to be sent.
- **Audit trail** — Every record tracks createdBy, deletedBy, deletedAt for full accountability.
```

---

## You're done! 🎉

Your final project structure:
```
finance-backend/
├── src/
│   ├── data/store.js
│   ├── middleware/auth.js
│   ├── routes/authRoutes.js
│   ├── routes/userRoutes.js
│   ├── routes/recordRoutes.js
│   ├── routes/dashboardRoutes.js
│   ├── controllers/authController.js
│   ├── controllers/userController.js
│   ├── controllers/recordController.js
│   ├── controllers/dashboardController.js
│   ├── utils/token.js
│   └── utils/response.js
├── .env
├── package.json
├── server.js
└── README.md
=======
# finance-backend
Finance Dashboard Backend with Role-Based Access Control
>>>>>>> cca8de1f7688ab88f3a0e73d55fd81e7b6deb5ff
#   f i n a n c e - b a c k e n d 
 
 
