# Getting Started Guide - Employee Management System

This guide walks you through setting up and running the Employee Management System from scratch.

## Quick Start (5 minutes)

### 1. Install Dependencies
```bash
npm install
```

### 2. Set Up Supabase
[Follow the Supabase Setup section in README.md](#set-up-supabase)

### 3. Configure Environment
```bash
cp .env.example .env.local
# Edit .env.local with your Supabase credentials
```

### 4. Run Development Server
```bash
npm run dev
```

### 5. Open in Browser
- Navigate to `http://localhost:5173`
- Create an account and start managing employees!

---

## Detailed Setup Steps

### Step 1: Create Supabase Project

1. Visit https://supabase.com
2. Click "Start your project" or sign in
3. Create a new free project:
   - Organization name: (create new or use existing)
   - Project name: "employee-management"
   - Password: (secure password)
   - Region: (closest to you)
4. Wait for project initialization (2-3 minutes)

### Step 2: Get Supabase Credentials

1. In the Supabase dashboard, go to **Settings** → **API**
2. Copy these values:
   - **Project URL** → `VITE_SUPABASE_URL`
   - **anon public** → `VITE_SUPABASE_ANON_KEY`

### Step 3: Create Database Table

1. Go to **SQL Editor** in Supabase dashboard
2. Click **New Query**
3. Paste the SQL from credentials section in README.md
4. Click **Run** button

### Step 4: Configure Local Environment

1. In project root, find `.env.example`
2. Create new file `.env.local` (copy of .env.example)
3. Fill in your Supabase credentials:

```env
VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

**Important:** Never commit `.env.local` to git. It's in `.gitignore` for security.

### Step 5: Install & Run

```bash
# Install npm packages
npm install

# Start development server
npm run dev
```

The app opens at `http://localhost:5173`

### Step 6: Create Test User

1. Click "Sign up here" link
2. Enter email and password
3. Check email for confirmation link
4. Click confirmation link
5. Return to app and login

---

## Features Walkthrough

### Dashboard After Login
- **Header:** Shows logged-in email and logout button
- **Left Panel:** Form to add/edit employees
- **Right Panel:** Table showing all employees

### Adding an Employee
1. Form appears on the left side
2. Fill in: Name, Email, Position, Salary
3. Click "Add Employee"
4. Success message appears
5. Table updates automatically

### Editing an Employee
1. Click "Edit" button next to employee
2. Form pre-fills with employee data
3. Modify fields as needed
4. Click "Update Employee"
5. Changes save immediately

### Deleting an Employee
1. Click "Delete" button next to employee
2. Confirm deletion in popup
3. Employee removed from table
4. Success message appears

---

## Project Architecture

### Frontend Structure
```
src/
├── pages/          # Full page components
│   ├── Login.jsx
│   ├── Register.jsx
│   └── Dashboard.jsx
├── components/     # Reusable components
│   ├── EmployeeForm.jsx
│   ├── EmployeeTable.jsx
│   └── ProtectedRoute.jsx
├── context/        # State management
│   └── AuthContext.jsx
└── lib/            # Utilities
    └── supabaseClient.js
```

### Data Flow
```
User Action
    ↓
Component Handler
    ↓
Supabase API Call
    ↓
Update Local State
    ↓
Re-render Component
    ↓
Display to User
```

### Authentication Flow
```
1. User opens app
2. AuthContext checks existing session
3. If logged in: Show Dashboard
4. If not logged in: Show Login page
5. On login: Set user in context
6. On logout: Clear user from context
```

---

## Common Tasks

### Change Login Page Styling
- Edit `src/pages/Login.jsx`
- Tailwind classes are in JSX
- Colors, sizes, spacing configurable

### Add New Employee Fields
1. Update employees table in Supabase (add column)
2. Update EmployeeForm.jsx (add input field)
3. Update EmployeeTable.jsx (add table column)
4. Update Dashboard.jsx (handle field in submit)

### Customize Colors
- Edit `tailwind.config.js`
- Modify theme.extend.colors
- Reference colors by name in Tailwind classes

### Deploy to Production
```bash
# Build optimized version
npm run build

# Creates 'dist' folder ready for deployment
# Deploy 'dist' folder to: Vercel, Netlify, or any hosting
```

---

## Debugging Tips

### Enable Detailed Logging
Add to `src/lib/supabaseClient.js`:
```javascript
export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: { persistSession: true },
})
```

### Check Network Requests
1. Open Browser DevTools (F12)
2. Go to Network tab
3. Perform actions (login, add employee)
4. See API calls to Supabase

### View Database Directly
1. Open Supabase dashboard
2. Go to Table Editor
3. Click "employees" table
4. See all data in real-time

### Console Errors
1. Open Browser DevTools (F12)
2. Go to Console tab
3. Look for red error messages
4. Read error details for hints

---

## Environment Variables Reference

Only two environment variables needed:

| Variable | Source | Purpose |
|----------|--------|---------|
| `VITE_SUPABASE_URL` | Supabase Settings > API | Database location |
| `VITE_SUPABASE_ANON_KEY` | Supabase Settings > API | Client authentication |

Prefix `VITE_` allows access in browsers (Vite convention).

---

## File Purposes

### Configuration Files
- `vite.config.js` - Vite dev server settings
- `tailwind.config.js` - Tailwind CSS customization
- `postcss.config.js` - CSS processing
- `package.json` - Dependencies and scripts

### Source Code
- `src/main.jsx` - App entry point
- `src/App.jsx` - Routing and layout
- `src/index.css` - Global styles

### Database
- `supabaseClient.js` - Connection to Supabase
- Employees table in Supabase database

---

## Performance Optimization

The app is already optimized, but you can further:

### Lazy Load Routes
```javascript
const Dashboard = lazy(() => import('./pages/Dashboard'))
```

### Add Pagination
Limit employees per page, load more on scroll

### Cache Employee Data
Store in React Context or local storage

### Optimize Images
Compress employee profile pictures

---

## Security Checklist

✅ Never share `.env.local` file
✅ Keep npm packages updated
✅ Use HTTPS in production
✅ Enable email verification in Supabase
✅ Set Row Level Security policies
✅ Regular backups of Supabase database
✅ Use strong passwords for Supabase admin

---

## Next Steps

1. **Complete Setup:** Follow all configuration steps above
2. **Explore Features:** Add/edit/delete employees
3. **Customize:** Modify colors, fields, styling
4. **Deploy:** Build and deploy to production
5. **Enhance:** Add features from "Future Enhancements"

---

## Getting Help

### Documentation
- [Vite Docs](https://vitejs.dev/)
- [React Docs](https://react.dev/)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [Supabase Docs](https://supabase.com/docs)

### Troubleshooting
See README.md **Troubleshooting** section

### Ask Questions
Document the error and check:
1. Browser console (DevTools)
2. Supabase dashboard
3. Network tab in DevTools
4. Environment variables setup

---

**You're all set! Start building and managing employees! 🚀**
