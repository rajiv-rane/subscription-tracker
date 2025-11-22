# Subscription Tracker API - Commands Reference

This file documents the common commands and workflow for testing the Subscription Tracker API.

## Server Setup

### Start the Development Server
```bash
npm run dev
```
Starts the server with nodemon (auto-restart on file changes) on `http://localhost:5500`

### Start the Production Server
```bash
npm start
```
Starts the server with node on `http://localhost:5500`

---

## Authentication Workflow

### Step 1: Sign Up (Create New User)
```bash
http POST http://localhost:5500/api/v1/auth/sign-up \
  name="Your Name" \
  email="your.email@example.com" \
  password="yourpassword"
```

**Response:** Returns a JWT token and user data. Save the token for subsequent requests.

### Step 2: Sign In (Get Token)
```bash
http POST http://localhost:5500/api/v1/auth/sign-in \
  email="your.email@example.com" \
  password="yourpassword"
```

**Response:** Returns a JWT token. Copy the token from the response.

**Example Response:**
```json
{
  "success": true,
  "message": "User signed in successfully",
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "user": { ... }
  }
}
```

---

## Subscription Operations

### Step 3: Create Subscription (Requires Authentication)
```bash
http POST http://localhost:5500/api/v1/subscriptions \
  Authorization:"Bearer YOUR_TOKEN_HERE" \
  name="Netflix" \
  price:=15.99 \
  currency="USD" \
  frequency="monthly" \
  category="entertainment" \
  startDate="2024-02-01T00:00:00.000Z" \
  paymentMethod="credit card"
```

**Note:** Replace `YOUR_TOKEN_HERE` with the token from Step 2.

**Required Fields:**
- `name`: Subscription name (2-100 characters)
- `price`: Price (number, must be > 0)
- `category`: One of: sports, news, entertainment, lifestyle, technology, finance, politics, other
- `paymentMethod`: Payment method (string)
- `startDate`: Start date (ISO date string, must be in the past)

**Optional Fields:**
- `currency`: USD, EUR, or GBP (default: USD)
- `frequency`: daily, weekly, monthly, or yearly
- `status`: active, cancelled, or expired (default: active)
- `renewalDate`: Renewal date (ISO date string)

### Step 4: Get User Subscriptions (Requires Authentication)
```bash
http GET http://localhost:5500/api/v1/subscriptions/user/USER_ID \
  Authorization:"Bearer YOUR_TOKEN_HERE"
```

**Note:** 
- Replace `USER_ID` with the actual user ID (e.g., `691c7a2e14bcbe7a7a9f39ba`)
- Replace `YOUR_TOKEN_HERE` with your token
- The authenticated user must match the USER_ID in the URL

---

## Alternative: Using cURL (Linux/Mac/Git Bash)

### Sign In
```bash
curl -X POST http://localhost:5500/api/v1/auth/sign-in \
  -H "Content-Type: application/json" \
  -d "{\"email\":\"your.email@example.com\",\"password\":\"yourpassword\"}"
```

### Create Subscription
```bash
curl -X POST http://localhost:5500/api/v1/subscriptions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -d "{\"name\":\"Netflix\",\"price\":15.99,\"currency\":\"USD\",\"frequency\":\"monthly\",\"category\":\"entertainment\",\"startDate\":\"2024-02-01T00:00:00.000Z\",\"paymentMethod\":\"credit card\"}"
```

### Get User Subscriptions
```bash
curl -X GET http://localhost:5500/api/v1/subscriptions/user/USER_ID \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

### Example: QStash/Upstash Publish
```bash
curl -X POST http://127.0.0.1:8080/v2/publish/https://example.com \
  -H "Authorization: Bearer eyJVc2VySUQiOiJkZWZhdWx0VXNlciIsIlBhc3N3b3JkIjoiZGVmYXVsdFBhc3N3b3JkIn0="
```

---

## PowerShell (Windows)

**Important:** In PowerShell, `curl` is aliased to `Invoke-WebRequest`, which has different syntax and doesn't support curl flags like `--version`. 

**To use the actual curl command:**
- Use `curl.exe` instead of `curl` (curl is installed on Windows 10+)
- Check curl version: `curl.exe --version`
- Use backticks `` ` `` for line continuation in PowerShell (not `\`)

**Alternative:** Use PowerShell's native `Invoke-RestMethod` or `Invoke-WebRequest` (see examples below).

### Option 1: Use curl.exe (Recommended for curl syntax)

**Note:** Always use `curl.exe` (not `curl`) in PowerShell to access the actual curl binary.

#### Sign In
```powershell
curl.exe -X POST http://localhost:5500/api/v1/auth/sign-in `
  -H "Content-Type: application/json" `
  -d "{\"email\":\"your.email@example.com\",\"password\":\"yourpassword\"}"
```

#### Create Subscription
```powershell
curl.exe -X POST http://localhost:5500/api/v1/subscriptions `
  -H "Content-Type: application/json" `
  -H "Authorization: Bearer YOUR_TOKEN_HERE" `
  -d "{\"name\":\"Netflix\",\"price\":15.99,\"currency\":\"USD\",\"frequency\":\"monthly\",\"category\":\"entertainment\",\"startDate\":\"2024-02-01T00:00:00.000Z\",\"paymentMethod\":\"credit card\"}"
```

#### Get User Subscriptions
```powershell
curl.exe -X GET http://localhost:5500/api/v1/subscriptions/user/USER_ID `
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

#### Example: QStash/Upstash Publish (Single Line)
```powershell
curl.exe -X POST http://127.0.0.1:8080/v2/publish/https://example.com -H "Authorization: Bearer eyJVc2VySUQiOiJkZWZhdWx0VXNlciIsIlBhc3N3b3JkIjoiZGVmYXVsdFBhc3N3b3JkIn0="
```

#### Example: QStash/Upstash Publish (Multi-line with backticks)
```powershell
curl.exe -X POST http://127.0.0.1:8080/v2/publish/https://example.com `
  -H "Authorization: Bearer eyJVc2VySUQiOiJkZWZhdWx0VXNlciIsIlBhc3N3b3JkIjoiZGVmYXVsdFBhc3N3b3JkIn0="
```

### Option 2: Use Invoke-RestMethod (Recommended for PowerShell)

#### Sign In
```powershell
$body = @{
    email = "your.email@example.com"
    password = "yourpassword"
} | ConvertTo-Json

Invoke-RestMethod -Uri "http://localhost:5500/api/v1/auth/sign-in" `
  -Method POST `
  -ContentType "application/json" `
  -Body $body
```

#### Create Subscription
```powershell
$token = "YOUR_TOKEN_HERE"
$body = @{
    name = "Netflix"
    price = 15.99
    currency = "USD"
    frequency = "monthly"
    category = "entertainment"
    startDate = "2024-02-01T00:00:00.000Z"
    paymentMethod = "credit card"
} | ConvertTo-Json

Invoke-RestMethod -Uri "http://localhost:5500/api/v1/subscriptions" `
  -Method POST `
  -ContentType "application/json" `
  -Headers @{Authorization = "Bearer $token"} `
  -Body $body
```

#### Get User Subscriptions
```powershell
$token = "YOUR_TOKEN_HERE"
$userId = "691c7a2e14bcbe7a7a9f39ba"

Invoke-RestMethod -Uri "http://localhost:5500/api/v1/subscriptions/user/$userId" `
  -Method GET `
  -Headers @{Authorization = "Bearer $token"}
```

### Option 3: Use Invoke-WebRequest (Alternative)
```powershell
$response = Invoke-WebRequest -Uri "http://localhost:5500/api/v1/auth/sign-in" `
  -Method POST `
  -ContentType "application/json" `
  -Body '{"email":"your.email@example.com","password":"yourpassword"}'

$response.Content | ConvertFrom-Json
```

---

## Important Notes

1. **Always include Authorization header** for protected routes (subscriptions endpoints)
2. **Token format:** `Bearer <token>` (include the word "Bearer" followed by a space)
3. **Route order matters:** Specific routes like `/user/:id` must be defined before generic routes like `/:id`
4. **User ID format:** MongoDB ObjectId (24 character hex string)

---

## Troubleshooting

### PowerShell curl Error

#### Error 1: `Cannot bind parameter 'Headers'` or `--version` not recognized
**Cause:** In PowerShell, `curl` is aliased to `Invoke-WebRequest`, which doesn't support curl flags.

**Solution:** Always use `curl.exe` instead of `curl` in PowerShell.

```powershell
# Wrong (PowerShell interprets curl as Invoke-WebRequest):
curl --version
curl -X POST http://localhost:5500/api/v1/auth/sign-in -H "Authorization: Bearer token"

# Correct (use curl.exe):
curl.exe --version
curl.exe -X POST http://localhost:5500/api/v1/auth/sign-in -H "Authorization: Bearer token"
```

#### Error 2: Line continuation issues
**Cause:** PowerShell uses backticks `` ` `` for line continuation, not backslashes `\`.

```powershell
# Wrong (backslash doesn't work in PowerShell):
curl.exe -X POST http://localhost:5500/api/v1/auth/sign-in \
  -H "Content-Type: application/json"

# Correct (use backtick):
curl.exe -X POST http://localhost:5500/api/v1/auth/sign-in `
  -H "Content-Type: application/json"
```

#### Alternative: Use PowerShell native commands
```powershell
# Use Invoke-RestMethod instead:
Invoke-RestMethod -Uri "http://localhost:5500/api/v1/auth/sign-in" `
  -Method POST `
  -Headers @{Authorization = "Bearer token"}
```

### 401 Unauthorized Error
- Check if Authorization header is included
- Verify token is valid and not expired
- Ensure token format is correct: `Bearer <token>`

### Route Not Found
- Verify route order in `routes/subscription.routes.js`
- Specific routes must come before parameterized routes

### Database Connection Issues
- Check MongoDB connection string in `.env.development.local`
- Ensure MongoDB is running

