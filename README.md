# Employee Management System - Full Stack

A complete full-stack Employee Management System built with React (Vite), Tailwind CSS, and Supabase (PostgreSQL).

## Features

✅ **Authentication**
- Supabase authentication with email/password
- Secure session management
- Protected routes
- User logout functionality

✅ **Employee Management (CRUD)**
- Create new employees
- Read and display employees in a table
- Update employee details
- Delete employees with confirmation
- Real-time data synchronization

✅ **User Interface**
- Modern, clean design with Tailwind CSS
- Fully responsive layout
- Loading states and error handling
- Success/error notifications
- Modal form for employee management

✅ **Security**
- Route protection for authenticated users only
- Secure Supabase client configuration
- Environment variable management
- Input validation

## Project Structure

```
employee-management-system/
├── src/
│   ├── components/
│   │   ├── EmployeeForm.jsx      # Form for creating/editing employees
│   │   ├── EmployeeTable.jsx     # Table to display employees
│   │   └── ProtectedRoute.jsx    # Route protection component
│   ├── context/
│   │   └── AuthContext.jsx       # Authentication state management
│   ├── lib/
│   │   └── supabaseClient.js     # Supabase client configuration
│   ├── pages/
│   │   ├── Login.jsx             # Login page
│   │   ├── Register.jsx          # Registration page
│   │   └── Dashboard.jsx         # Main employee management dashboard
│   ├── App.jsx                   # Main app component with routing
│   ├── main.jsx                  # Application entry point
│   └── index.css                 # Tailwind CSS styles
├── index.html                     # HTML entry point
├── vite.config.js                 # Vite configuration
├── tailwind.config.js             # Tailwind CSS configuration
├── postcss.config.js              # PostCSS configuration
├── package.json                   # Project dependencies
├── .env.example                   # Environment variables template
└── README.md                      # This file
```

## Prerequisites

- Node.js (v16 or higher)
- npm or yarn package manager
- Supabase account (free tier available at https://supabase.com)

## Setup Instructions

### 1. Clone/Create the Project

The project files are already created in your workspace. Navigate to the project directory:

```bash
cd PRODIGY_FS_02
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Set Up Supabase

1. Go to [Supabase](https://supabase.com) and create a free account
2. Create a new project
3. In your Supabase dashboard, navigate to the SQL Editor
4. Run the following SQL to create the `employees` table:

```sql
-- Create employees table
CREATE TABLE employees (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  position TEXT NOT NULL,
  salary NUMERIC NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Enable Row Level Security
ALTER TABLE employees ENABLE ROW LEVEL SECURITY;

-- Create policy to allow authenticated users to see all employees
CREATE POLICY "Allow authenticated users to view employees" ON employees
  FOR SELECT
  USING (auth.role() = 'authenticated_user');

-- Create policy to allow authenticated users to insert employees
CREATE POLICY "Allow authenticated users to insert employees" ON employees
  FOR INSERT
  WITH CHECK (auth.role() = 'authenticated_user');

-- Create policy to allow authenticated users to update employees
CREATE POLICY "Allow authenticated users to update employees" ON employees
  FOR UPDATE
  USING (auth.role() = 'authenticated_user')
  WITH CHECK (auth.role() = 'authenticated_user');

-- Create policy to allow authenticated users to delete employees
CREATE POLICY "Allow authenticated users to delete employees" ON employees
  FOR DELETE
  USING (auth.role() = 'authenticated_user');

-- Create an index on email for faster queries
CREATE INDEX idx_employees_email ON employees(email);
```

### 4. Configure Environment Variables

1. Copy `.env.example` to `.env.local`:
   ```bash
   cp .env.example .env.local
   ```

2. Get your Supabase credentials:
   - Go to your Supabase project settings
   - Copy the Project URL and Anonymous Key
   - Add them to `.env.local`:

```env
VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-here
```

### 5. Run the Development Server

```bash
npm run dev
```

The application will start at `http://localhost:5173` by default.

### 6. Create Test Accounts

1. Click "Sign up here" on the login page
2. Create test accounts with valid email addresses
3. Supabase will send a confirmation email (check spam folder)
4. Confirm the email to activate the account
5. Log in with your credentials

### 7. Start Managing Employees

Once logged in, you can:
- ➕ Add new employees using the form
- 👁️ View all employees in the table
- ✏️ Edit employee details
- 🗑️ Delete employees (with confirmation)

## API Endpoints Used

All operations go through Supabase REST API:

- `GET /rest/v1/employees` - Fetch all employees
- `POST /rest/v1/employees` - Create new employee
- `PATCH /rest/v1/employees?id=eq.<id>` - Update employee
- `DELETE /rest/v1/employees?id=eq.<id>` - Delete employee
- Supabase Auth API for login/register/logout

## Environment Variables

| Variable | Description | Example |
|----------|-------------|---------|
| `VITE_SUPABASE_URL` | Your Supabase project URL | `https://xxxxx.supabase.co` |
| `VITE_SUPABASE_ANON_KEY` | Your Supabase anonymous key | `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...` |

## Component Details

### ProtectedRoute
Wraps routes that require authentication. Redirects unauthenticated users to the login page.

### AuthContext
Manages global authentication state including:
- Current user
- Login/Register/Logout functions
- Loading and error states

### EmployeeForm
Reusable form component for creating and editing employees.
- Form validation
- Loading states
- Error display

### EmployeeTable
Displays all employees in a formatted table with edit and delete actions.
- Formatted salary display
- Delete confirmation dialog
- Responsive design

### Dashboard
Main application page that combines all components and handles CRUD operations.
- Displays user email
- Form and table layout
- Success/error messages
- Logout button

## Styling

The application uses **Tailwind CSS** for all styling:
- Responsive design with mobile-first approach
- Utility-first CSS framework
- Custom color configuration available in `tailwind.config.js`

## Database Schema

### employees table
```
id          | UUID     | Primary Key
name        | text     | Not null
email       | text     | Not null
position    | text     | Not null
salary      | numeric  | Not null
created_at  | timestamp| Default: current time
```

## Build for Production

```bash
npm run build
```

This creates an optimized production build in the `dist` folder.

## Preview Production Build

```bash
npm run preview
```

## Error Handling

The application includes comprehensive error handling:
- Network error messages
- Form validation messages
- Success/error notifications
- Loading states during async operations
- Console logging for debugging

## Security Features

✅ Route protection with ProtectedRoute component
✅ Secure Supabase client initialization
✅ Environment variable protection
✅ Row Level Security (RLS) policies in Supabase
✅ Automatic session management
✅ Logout on auth errors

## Troubleshooting

### "Missing Supabase credentials" error
- Ensure `.env.local` file exists
- Verify environment variables are set correctly
- Restart dev server after adding env variables

### Authentication not working
- Check that Supabase project is active
- Verify VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY are correct
- Ensure email confirmation is enabled in Supabase Auth settings

### Employees not loading
- Check browser console for errors
- Verify RLS policies are correctly configured in Supabase
- Ensure you're logged in as an authenticated user
- Verify the employees table exists in your database

### Port already in use
- Change the port in `vite.config.js`
- Or kill the process using port 5173

## Technologies Used

- **React 18** - UI library
- **Vite** - Build tool and dev server
- **React Router v6** - Client-side routing
- **Tailwind CSS** - Utility-first CSS framework
- **Supabase** - Backend, database, and authentication
- **PostCSS** - CSS transformation

## Future Enhancements

- Department/Team management
- Employee search and filtering
- CSV export functionality
- Role-based access control (Admin/User)
- Employee performance tracking
- Salary history
- File/document uploads
- Email notifications
- Dark mode support

## Support

For issues or questions:
1. Check the troubleshooting section
2. Review browser console for errors
3. Check Supabase dashboard for database issues
4. Verify environment variables and credentials

## License

This project is open source and available under the MIT License.

---

**Happy Employee Managing! 🎉**
