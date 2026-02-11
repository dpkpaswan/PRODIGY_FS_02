# Component Documentation

Complete documentation of all React components in the Employee Management System.

## Table of Contents

1. [Authentication Context](#authentication-context)
2. [Protected Route](#protected-route)
3. [Login Component](#login-component)
4. [Register Component](#register-component)
5. [Dashboard Component](#dashboard-component)
6. [Employee Form](#employee-form)
7. [Employee Table](#employee-table)

---

## Authentication Context

**File:** `src/context/AuthContext.jsx`

Provides global authentication state and functions for the entire application.

### Purpose
- Manage user authentication state
- Handle login/register/logout
- Provide auth context to all components

### Features
- Session persistence
- Auth state change listeners
- Error handling and messages
- Loading states

### Usage

```javascript
import { useAuth } from '../context/AuthContext'

function MyComponent() {
  const { user, isAuthenticated, login, logout } = useAuth()
  
  return (
    <div>
      {isAuthenticated ? (
        <p>Welcome {user.email}</p>
      ) : (
        <p>Please log in</p>
      )}
    </div>
  )
}
```

### Available Properties

```javascript
{
  user: {
    id: 'uuid',
    email: 'user@example.com',
    // ... other user properties
  },
  isAuthenticated: boolean,
  loading: boolean,
  error: string | null,
  setError: (error: string) => void,
  login: (email, password) => Promise<{success, data?, error?}>,
  register: (email, password) => Promise<{success, data?, error?}>,
  logout: () => Promise<{success, error?}>,
}
```

### Methods

#### login(email, password)
Authenticates a user with email and password.

```javascript
const result = await login('user@example.com', 'password123')
if (result.success) {
  // Navigate to dashboard
} else {
  console.error(result.error)
}
```

#### register(email, password)
Creates a new user account.

```javascript
const result = await register('newuser@example.com', 'password123')
if (result.success) {
  // Show confirmation message
}
```

#### logout()
Clears user session and logs out.

```javascript
const result = await logout()
if (result.success) {
  // Navigate to login
}
```

---

## Protected Route

**File:** `src/components/ProtectedRoute.jsx`

Wrapper component that restricts access to authenticated users only.

### Purpose
- Prevent unauthenticated access to protected pages
- Show loading state during auth check
- Redirect to login if not authenticated

### Usage

```javascript
<Route
  path="/dashboard"
  element={
    <ProtectedRoute>
      <Dashboard />
    </ProtectedRoute>
  }
/>
```

### Behavior

| Condition | Behavior |
|-----------|----------|
| Loading | Show spinner |
| Not authenticated | Redirect to /login |
| Authenticated | Render children |

---

## Login Component

**File:** `src/pages/Login.jsx`

Landing page for user authentication.

### Purpose
- Allow users to sign in with email/password
- Validate credentials against Supabase
- Show error messages
- Redirect to dashboard on success

### Features
- Email and password inputs
- Form validation
- Loading states
- Error messages
- Link to registration
- Responsive design
- Nice gradient background

### Usage

```javascript
import { Login } from './pages/Login'

<Route path="/login" element={<Login />} />
```

### User Flow

1. User enters email and password
2. Click "Sign In" button
3. Form validates inputs
4. Sends credentials to Supabase
5. If valid: Redirect to dashboard
6. If invalid: Show error message

### Customization

Change colors in Tailwind classes:
```javascript
bg-blue-600 hover:bg-blue-700  // Button color
from-blue-50 to-indigo-100      // Background gradient
```

---

## Register Component

**File:** `src/pages/Register.jsx`

Page for creating new user accounts.

### Purpose
- Allow new users to create accounts
- Validate password requirements
- Confirm password matching
- Send confirmation email

### Features
- Email input
- Password input with requirements
- Confirm password field
- Password validation (minimum 6 characters)
- Success/error messages
- Link to login page
- Auto-redirect after success

### Usage

```javascript
import { Register } from './pages/Register'

<Route path="/register" element={<Register />} />
```

### Password Requirements

- Minimum 6 characters
- Must match confirmation field

### User Flow

1. User enters email
2. User enters password (min 6 chars)
3. User confirms password
4. Click "Create Account"
5. Supabase creates account
6. Confirmation email sent
7. Show success message
8. Auto-redirect to login after 2 seconds

---

## Dashboard Component

**File:** `src/pages/Dashboard.jsx`

Main application page for employee management.

### Purpose
- Display logged-in user info
- Show employee management interface
- Handle CRUD operations
- Display success/error messages
- Provide refresh functionality

### Features
- Two-column layout (form + table)
- Responsive design (stacks on mobile)
- Employee count display
- Real-time data refresh
- Loading and error states
- Success notifications
- Logout button

### Usage

```javascript
<ProtectedRoute>
  <Dashboard />
</ProtectedRoute>
```

### State Management

```javascript
{
  employees: Array<Employee>,        // All employees
  loading: boolean,                  // Fetching data
  error: string | null,              // Error message
  success: string | null,            // Success message
  showForm: boolean,                 // Show form toggle
  editingEmployee: Employee | null,  // Currently editing
  formLoading: boolean,              // Form submission
}
```

### Layout

```
┌─────────────────────────────────────┐
│         Header & Logout             │
├──────────────┬──────────────────────┤
│              │                      │
│  Add Form    │   Employees Table    │
│  (or button) │                      │
│              │                      │
└──────────────┴──────────────────────┘
```

### Key Functions

#### fetchEmployees()
Loads all employees from Supabase
```javascript
await fetchEmployees()
```

#### handleAddEmployee(formData)
Creates or updates employee
```javascript
const formData = {
  name: 'John Doe',
  email: 'john@example.com',
  position: 'Engineer',
  salary: 80000
}
await handleAddEmployee(formData)
```

#### handleEditEmployee(employee)
Shows form with employee data
```javascript
handleEditEmployee(employee)
```

#### handleDeleteEmployee(id)
Deletes employee after confirmation
```javascript
handleDeleteEmployee(employee.id)
```

#### handleLogout()
Logs out and redirects to login
```javascript
handleLogout()
```

---

## Employee Form

**File:** `src/components/EmployeeForm.jsx`

Reusable form component for creating and editing employees.

### Purpose
- Collect employee data
- Validate inputs
- Handle both create and edit modes
- Show loading and error states

### Props

```javascript
{
  onSubmit: (formData) => void,           // Form submission handler
  loading: boolean,                        // Loading state
  error: string | null,                   // Error message
  initialData?: {                          // Pre-fill data for editing
    name: string,
    email: string,
    position: string,
    salary: number
  },
  onCancel?: () => void                   // Cancel editing
}
```

### Usage

```javascript
import { EmployeeForm } from '../components/EmployeeForm'

<EmployeeForm
  onSubmit={handleAddEmployee}
  loading={formLoading}
  error={error}
  initialData={editingEmployee}
  onCancel={handleCancel}
/>
```

### Features

- Text input for name
- Email input with validation
- Text input for position
- Number input for salary
- Automatic focus on mount
- Disabled submit while loading
- Cancel button when editing
- Form validation
- Error display

### Form Fields

| Field | Type | Validation | Placeholder |
|-------|------|-----------|-------------|
| name | text | Required | John Doe |
| email | email | Required, valid email | john@example.com |
| position | text | Required | Software Engineer |
| salary | number | Required, > 0 | 50000 |

### Submission

```javascript
// User fills form and clicks submit
{
  name: 'Jane Smith',
  email: 'jane@company.com',
  position: 'Manager',
  salary: 95000
}
// Passed to onSubmit handler
```

### Customization

Show edit vs create button:
```javascript
{editingEmployee ? 'Update Employee' : 'Add Employee'}
```

Change field labels in JSX

---

## Employee Table

**File:** `src/components/EmployeeTable.jsx`

Displays all employees in a formatted table with actions.

### Purpose
- Display employee list
- Show employee details
- Provide edit and delete actions
- Show loading and empty states

### Props

```javascript
{
  employees: Array<{          // Employee data
    id: string,
    name: string,
    email: string,
    position: string,
    salary: number,
    created_at: string
  }>,
  loading: boolean,            // Loading state
  onEdit: (employee) => void, // Edit button handler
  onDelete: (id) => void      // Delete button handler
}
```

### Usage

```javascript
import { EmployeeTable } from '../components/EmployeeTable'

<EmployeeTable
  employees={employees}
  loading={loading}
  onEdit={handleEditEmployee}
  onDelete={handleDeleteEmployee}
/>
```

### Features

- Responsive table layout
- Formatted salary display (with commas)
- Horizontal scrolling on mobile
- Hover effects on rows
- Loading animation
- Empty state message
- Edit button per row
- Delete button with confirmation
- Delete confirmation dialog

### Table Columns

| Column | Format | Sorting |
|--------|--------|---------|
| Name | Text | No |
| Email | Text | No |
| Position | Text | No |
| Salary | $99,999.99 | No |
| Actions | Edit/Delete | No |

### Loading State

Shows spinner with "Loading employees..." message

### Empty State

Shows message: "No employees found. Add one to get started!"

### Delete Confirmation

When user clicks delete:
```javascript
if (confirm('Are you sure you want to delete Jane Smith?')) {
  // Delete happens
}
```

### Styling

- Alternating row colors on hover
- Blue edit button (bg-blue-500)
- Red delete button (bg-red-500)
- Light gray table header
- Responsive padding

---

## Component Hierarchy

```
App
├── AuthProvider
│   ├── Login
│   ├── Register
│   └── ProtectedRoute
│       └── Dashboard
│           ├── EmployeeForm
│           └── EmployeeTable
```

---

## Data Flow Example

User adds new employee:

```
User Input
    ↓
EmployeeForm.onSubmit()
    ↓
Dashboard.handleAddEmployee()
    ↓
supabase.from('employees').insert()
    ↓
Success notification
    ↓
Dashboard.fetchEmployees()
    ↓
Update employees state
    ↓
EmployeeTable re-renders
    ↓
New employee appears in table
```

---

## Error Handling

All components handle errors gracefully:

```javascript
try {
  // API call
  const result = await operateOnDatabase()
} catch (err) {
  setError(err.message || 'Something went wrong')
  console.error('Full error:', err)
}
```

Errors display in red boxes:
```
┌─────────────────────────┐
│ ❌ Error message here   │
└─────────────────────────┘
```

---

## Performance Tips

### Memoization

For large lists, memoize components:

```javascript
export const EmployeeRow = React.memo(({ employee }) => {
  // Component code
})
```

### Lazy Loading

Load dashboard only when needed:

```javascript
const Dashboard = lazy(() => import('./pages/Dashboard'))
```

### Pagination

Limit employees per page:

```javascript
.limit(50)  // Only 50 at a time
.offset(currentPage * 50)  // Skip earlier pages
```

---

## Testing Components

Example test for EmployeeForm:

```javascript
import { render, screen } from '@testing-library/react'
import { EmployeeForm } from './EmployeeForm'

test('renders form with name input', () => {
  render(
    <EmployeeForm 
      onSubmit={jest.fn()} 
      loading={false}
    />
  )
  expect(screen.getByPlaceholderText(/John Doe/)).toBeInTheDocument()
})
```

---

## Extending Components

### Add New Field

1. **Update form:**
   ```javascript
   // In EmployeeForm.jsx
   <input name="department" ... />
   ```

2. **Update table:**
   ```javascript
   // In EmployeeTable.jsx
   <td>{employee.department}</td>
   ```

3. **Update state:**
   ```javascript
   // In Dashboard.jsx
   const formData = {
     ...
     department: ''
   }
   ```

---

## Best Practices

✅ Keep components focused on single responsibility
✅ Use hooks for state management
✅ Handle errors gracefully
✅ Show loading states
✅ Provide user feedback
✅ Use semantic HTML
✅ Follow accessibility guidelines
✅ Comment complex logic
✅ Avoid prop drilling (use context)

---

**For questions or issues, check the main README.md or GETTING_STARTED.md**
