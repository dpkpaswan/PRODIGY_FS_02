# API Documentation

Reference for all API calls used in the Employee Management System.

## Overview

The app uses **Supabase REST API** and **Supabase Auth API** for all operations. All requests are handled through the Supabase JavaScript client.

---

## Authentication API

### Sign Up (Register)

Creates a new user account.

**Method:** `POST`
**Endpoint:** Supabase Auth API

**Code:**
```javascript
const { data, error } = await supabase.auth.signUp({
  email: 'user@example.com',
  password: 'securepassword123',
})
```

**Parameters:**
- `email` (string, required): User email address
- `password` (string, required): User password (min 6 characters)

**Response:**
```javascript
{
  data: {
    user: {
      id: 'uuid',
      email: 'user@example.com',
      // ... other properties
    },
    session: null  // Email confirmation required first
  },
  error: null
}
```

**Error Cases:**
- Email already exists
- Invalid email format
- Password too short
- Network error

---

### Sign In (Login)

Authenticates a user and starts a session.

**Method:** `POST`
**Endpoint:** Supabase Auth API

**Code:**
```javascript
const { data, error } = await supabase.auth.signInWithPassword({
  email: 'user@example.com',
  password: 'securepassword123',
})
```

**Parameters:**
- `email` (string, required): User email
- `password` (string, required): User password

**Response:**
```javascript
{
  data: {
    user: {
      id: 'uuid',
      email: 'user@example.com',
      confirmed_at: '2024-02-11T10:00:00'
    },
    session: {
      access_token: 'eyJhbGc...',
      refresh_token: 'refresh_token...',
      expires_in: 3600
    }
  },
  error: null
}
```

**Error Cases:**
- User not found
- Invalid password
- Email not confirmed
- Account disabled

---

### Sign Out (Logout)

Ends user session.

**Method:** `POST`
**Endpoint:** Supabase Auth API

**Code:**
```javascript
const { error } = await supabase.auth.signOut()
```

**Parameters:** None

**Response:**
```javascript
{
  error: null  // Success (no data returned)
}
```

---

### Get Current Session

Retrieves current authenticated user's session.

**Method:** `GET`
**Endpoint:** Supabase Auth API

**Code:**
```javascript
const { data: { session } } = await supabase.auth.getSession()
```

**Response:**
```javascript
{
  data: {
    session: {
      access_token: 'eyJhbGc...',
      user: {
        id: 'uuid',
        email: 'user@example.com'
      }
    }
  }
}
```

---

### Listen to Auth Changes

Subscribe to authentication state changes.

**Method:** Event listener
**Endpoint:** Supabase Auth API

**Code:**
```javascript
const { data: { subscription } } = supabase.auth.onAuthStateChange(
  (event, session) => {
    console.log('Auth event:', event)  // 'SIGNED_IN', 'SIGNED_OUT', etc.
    // Update UI based on session
  }
)

// Cleanup
subscription?.unsubscribe()
```

---

## Employee CRUD API

### Get All Employees

Retrieves list of all employees.

**Method:** `GET`
**Endpoint:** `/rest/v1/employees`

**Code:**
```javascript
const { data, error } = await supabase
  .from('employees')
  .select('*')
  .order('created_at', { ascending: false })
```

**Query Parameters:**
- `order` (optional): Sort column and direction
  - `ascending: true` - A to Z
  - `ascending: false` - Z to A

**Response:**
```javascript
{
  data: [
    {
      id: 'uuid-1',
      name: 'John Doe',
      email: 'john@example.com',
      position: 'Engineer',
      salary: 85000,
      created_at: '2024-02-11T10:00:00+00:00'
    },
    // ... more employees
  ],
  error: null
}
```

---

### Get Single Employee

Retrieves specific employee by ID.

**Method:** `GET`
**Endpoint:** `/rest/v1/employees?id=eq.<id>`

**Code:**
```javascript
const { data, error } = await supabase
  .from('employees')
  .select('*')
  .eq('id', 'employee-uuid')
  .single()
```

**Parameters:**
- `id` (string, required): Employee UUID

**Response:**
```javascript
{
  data: {
    id: 'uuid-1',
    name: 'John Doe',
    email: 'john@example.com',
    position: 'Engineer',
    salary: 85000,
    created_at: '2024-02-11T10:00:00+00:00'
  },
  error: null
}
```

---

### Create Employee

Creates a new employee record.

**Method:** `POST`
**Endpoint:** `/rest/v1/employees`

**Code:**
```javascript
const { data, error } = await supabase
  .from('employees')
  .insert([{
    name: 'Jane Smith',
    email: 'jane@example.com',
    position: 'Manager',
    salary: 95000
  }])
```

**Request Body:**
```json
{
  "name": "Jane Smith",
  "email": "jane@example.com",
  "position": "Manager",
  "salary": 95000
}
```

**Response:**
```javascript
{
  data: [{
    id: 'new-uuid',
    name: 'Jane Smith',
    email: 'jane@example.com',
    position: 'Manager',
    salary: 95000,
    created_at: '2024-02-11T11:30:00+00:00'
  }],
  error: null
}
```

**Validation:**
- All fields required (name, email, position, salary)
- Email must be unique (optional, can enforce)
- Salary must be number > 0
- created_at auto-generated

---

### Update Employee

Updates existing employee record.

**Method:** `PATCH`
**Endpoint:** `/rest/v1/employees?id=eq.<id>`

**Code:**
```javascript
const { data, error } = await supabase
  .from('employees')
  .update({
    name: 'Jane Smith Updated',
    position: 'Senior Manager'
  })
  .eq('id', 'employee-uuid')
```

**Parameters:**
- `id` (string, required): Employee UUID

**Request Body (partial update):**
```json
{
  "name": "Jane Smith Updated",
  "position": "Senior Manager"
}
```

**Response:**
```javascript
{
  data: [{
    id: 'uuid-1',
    name: 'Jane Smith Updated',
    email: 'jane@example.com',
    position: 'Senior Manager',
    salary: 95000,
    created_at: '2024-02-11T11:30:00+00:00'
  }],
  error: null
}
```

---

### Delete Employee

Permanently deletes an employee record.

**Method:** `DELETE`
**Endpoint:** `/rest/v1/employees?id=eq.<id>`

**Code:**
```javascript
const { error } = await supabase
  .from('employees')
  .delete()
  .eq('id', 'employee-uuid')
```

**Parameters:**
- `id` (string, required): Employee UUID

**Response:**
```javascript
{
  data: [],  // Empty array on success
  error: null
}
```

**Important:** This is permanent and cannot be undone. Implement backups!

---

## Advanced Queries

### Pagination

Get employees with pagination (50 per page):

```javascript
const pageSize = 50
const pageNum = 0  // Page 0, 1, 2, ...

const { data, error } = await supabase
  .from('employees')
  .select('*', { count: 'exact' })
  .range(pageNum * pageSize, (pageNum + 1) * pageSize - 1)
```

### Filtering

Get employees by position:

```javascript
const { data, error } = await supabase
  .from('employees')
  .select('*')
  .eq('position', 'Engineer')
```

### Text Search

Search by name or email:

```javascript
const { data, error } = await supabase
  .from('employees')
  .select('*')
  .or('name.ilike.%john%,email.ilike.%john%')
```

### Sorting

Sort by salary (descending):

```javascript
const { data, error } = await supabase
  .from('employees')
  .select('*')
  .order('salary', { ascending: false })
```

### Range Queries

Get employees with salary between values:

```javascript
const { data, error } = await supabase
  .from('employees')
  .select('*')
  .gte('salary', 50000)  // Greater than or equal
  .lte('salary', 100000)  // Less than or equal
```

---

## Error Handling

### Error Structure

All responses follow this pattern:

```javascript
const { data, error } = await supabaseCall()

if (error) {
  // error object:
  console.log(error.message)  // Human readable message
  console.log(error.status)   // HTTP status code
  console.log(error.code)     // Error code
} else {
  // Use data
}
```

### Common Errors

| Code | Message | Cause |
|------|---------|-------|
| 401 | Unauthorized | Not authenticated |
| 403 | Forbidden | RLS policy violation |
| 404 | Not found | Resource doesn't exist |
| 409 | Conflict | Duplicate key value |
| 422 | Invalid data | Validation error |
| 500 | Server error | Supabase issue |

### Error Handling Pattern

```javascript
try {
  const { data, error } = await supabase
    .from('employees')
    .select('*')
  
  if (error) {
    console.error('Database error:', error.message)
    setError(error.message)
    return
  }
  
  setEmployees(data)
} catch (err) {
  console.error('Network error:', err)
  setError('Failed to connect to database')
}
```

---

## Rate Limiting

Supabase free tier limits:
- **Requests:** No hard limit (fair use)
- **Connections:** 200
- **Database size:** 500MB
- **Bandwidth:** 2GB/month

For high traffic, upgrade plan.

---

## Authentication Token

### Access Token

Used for all requests automatically by Supabase client:

```
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

### Token Refresh

Supabase automatically refreshes tokens when expired:

```javascript
// No manual setup needed - handled by client
// Refresh token stored in localStorage automatically
```

---

## CORS Headers

All requests include CORS headers:

```
Access-Control-Allow-Origin: *
Access-Control-Allow-Methods: GET, POST, PATCH, DELETE
Access-Control-Allow-Headers: Content-Type, Authorization
```

Browser automatically allows requests from frontend.

---

## Real-time Subscriptions (Optional)

Listen to database changes in real-time:

```javascript
const subscription = supabase
  .from('employees')
  .on('*', payload => {
    console.log('Change:', payload.eventType)  // INSERT, UPDATE, DELETE
    console.log('New data:', payload.new)
    console.log('Old data:', payload.old)
  })
  .subscribe()

// Cleanup when component unmounts
subscription?.unsubscribe()
```

---

## API Response Times

Typical response times:

| Operation | Time |
|-----------|------|
| Login | 500ms - 1s |
| Get employees | 100ms - 500ms |
| Add employee | 200ms - 500ms |
| Update employee | 200ms - 500ms |
| Delete employee | 100ms - 300ms |

Slower responses may be due to network.

---

## Testing APIs

### Test in Browser Console

```javascript
// Get all employees
const { data } = await supabase
  .from('employees')
  .select('*')
console.log(data)

// Add employee
const { data } = await supabase
  .from('employees')
  .insert([{ name: 'Test', email: 'test@test.com', position: 'Test', salary: 50000 }])
console.log(data)
```

### Using cURL

```bash
# Get employees
curl https://your-project.supabase.co/rest/v1/employees \
  -H "Authorization: Bearer YOUR_ANON_KEY" \
  -H "Content-Type: application/json"
```

---

## Best Practices

✅ Always check for errors in responses
✅ Use try-catch for network errors
✅ Show loading states during API calls
✅ Cache data when possible
✅ Don't expose secret key in frontend
✅ Implement pagination for large datasets
✅ Use indexes for frequently queried columns
✅ Monitor API usage in dashboard
✅ Set appropriate timeouts (Vite default: 30s)

---

## Documentation Links

- [Supabase JavaScript Client](https://supabase.com/docs/reference/javascript)
- [Supabase REST API](https://supabase.com/docs/guides/api)
- [Supabase Auth](https://supabase.com/docs/guides/auth)

---

**For more details, see component documentation and troubleshooting guides.**
