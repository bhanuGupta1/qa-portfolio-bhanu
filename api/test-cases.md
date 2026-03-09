# Test Cases — DummyJSON API

> Note: Negative test cases PASS when the API returns the expected error response.

---

## A) Auth

**API-TC-01: Login with valid credentials**
- Endpoint: POST /auth/login
- Body: `{ "username": "emilys", "password": "emilyspass" }`
- Assertions:
  - Status 200
  - Response contains `accessToken` (string, not empty)
  - Token stored in environment variable
  - Response contains `username`, `email`, `firstName`
- Expected: 200 OK, token returned and stored for chained requests

**API-TC-02: Login with invalid credentials (negative)**
- Endpoint: POST /auth/login
- Body: `{ "username": "invalid_user_123", "password": "wrong_password" }`
- Assertions:
  - Status 400
  - Response contains `message` field
- Expected: 400 Bad Request with error message

**API-TC-03: Login with empty body (negative)**
- Endpoint: POST /auth/login
- Body: `{}`
- Assertions:
  - Status 400
  - Response contains `message` field
- Expected: 400 Bad Request with error message

---

## B) Users

**API-TC-04: GET all users**
- Endpoint: GET /users
- Assertions:
  - Status 200
  - Response contains `users` array
  - Response time < 1200ms
- Expected: 200 OK with users array

**API-TC-05: GET single user (valid ID)**
- Endpoint: GET /users/{{validUserId}}
- Assertions:
  - Status 200
  - Response contains `id` and `email`
  - Returned `id` matches requested `validUserId`
- Expected: 200 OK with correct user object

**API-TC-06: GET single user (invalid ID - negative)**
- Endpoint: GET /users/{{invalidUserId}}
- Assertions:
  - Status 404
- Expected: 404 Not Found

**API-TC-07: GET users with pagination (limit and skip)**
- Endpoint: GET /users?limit=5&skip=10
- Assertions:
  - Status 200
  - Returned users count equals 5 (matches limit)
  - `skip` value in response equals 10
- Expected: 200 OK with paginated results

---

## C) Products (CRUD)

**API-TC-08: GET all products**
- Endpoint: GET /products
- Assertions:
  - Status 200
  - Response contains `products` array
  - First product has `title` and `price`
- Expected: 200 OK with products array

**API-TC-08: GET protected endpoint without token**
- Steps: GET protected route without Authorization header
- Expected: 401 Unauthorized

**API-TC-09: GET protected endpoint with token**
- Steps: GET protected route with Authorization header from env token
- Expected: 200 OK and valid response
