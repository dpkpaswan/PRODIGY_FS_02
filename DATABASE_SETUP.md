# Database Setup Guide - Supabase

This guide provides detailed instructions for setting up the Supabase database for the Employee Management System.

## Prerequisites

- Supabase account (free at https://supabase.com)
- Active Supabase project

## Step-by-Step Database Setup

### 1. Create Supabase Project

If you haven't already:

1. Go to https://supabase.com
2. Click "Get Started"
3. Sign up with email or GitHub
4. Create new organization
5. Create first project:
   - **Name:** employee-management
   - **Password:** Choose secure password
   - **Region:** Select closest to you
6. Wait for initialization (2-3 minutes)

### 2. Access SQL Editor

1. In Supabase dashboard, click **SQL Editor** (left sidebar)
2. Click **New Query** button
3. You'll see SQL editor with "new query" tab

### 3. Create Employees Table

Copy and paste this SQL into the editor:

```sql
-- Create the employees table
CREATE TABLE employees (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  position TEXT NOT NULL,
  salary NUMERIC NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);
```

Click **Run** button (or press Ctrl+Enter).

You should see: "Success. No rows returned"

### 4. Enable Row Level Security (RLS)

RLS ensures users can only access their own data in production.

Keep the same SQL editor open and paste:

```sql
-- Enable Row Level Security on employees table
ALTER TABLE employees ENABLE ROW LEVEL SECURITY;
```

Click **Run**.

### 5. Create RLS Policies

These policies control who can access the data. Paste:

```sql
-- Policy: Allow authenticated users to view employees
CREATE POLICY "Allow authenticated users to view employees" ON employees
  FOR SELECT
  USING (auth.role() = 'authenticated_user');

-- Policy: Allow authenticated users to insert employees
CREATE POLICY "Allow authenticated users to insert employees" ON employees
  FOR INSERT
  WITH CHECK (auth.role() = 'authenticated_user');

-- Policy: Allow authenticated users to update employees
CREATE POLICY "Allow authenticated users to update employees" ON employees
  FOR UPDATE
  USING (auth.role() = 'authenticated_user')
  WITH CHECK (auth.role() = 'authenticated_user');

-- Policy: Allow authenticated users to delete employees
CREATE POLICY "Allow authenticated users to delete employees" ON employees
  FOR DELETE
  USING (auth.role() = 'authenticated_user');
```

Click **Run**.

### 6. Create Indexes (Optional but Recommended)

Indexes improve query performance:

```sql
-- Create index on email for faster searches
CREATE INDEX idx_employees_email ON employees(email);

-- Create index on created_at for sorting
CREATE INDEX idx_employees_created_at ON employees(created_at DESC);
```

Click **Run**.

### 7. Verify Table Creation

1. Go to **Table Editor** (left sidebar)
2. Click **employees** in table list
3. Verify columns appear:
   - id (UUID)
   - name (TEXT)
   - email (TEXT)
   - position (TEXT)
   - salary (NUMERIC)
   - created_at (TIMESTAMP)

---

## Database Schema Reference

### Employees Table Structure

| Column | Type | Constraints | Purpose |
|--------|------|-------------|---------|
| id | UUID | PRIMARY KEY, DEFAULT gen_random_uuid() | Unique identifier |
| name | TEXT | NOT NULL | Employee's full name |
| email | TEXT | NOT NULL | Employee's email address |
| position | TEXT | NOT NULL | Job position/title |
| salary | NUMERIC | NOT NULL | Annual salary |
| created_at | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP | Record creation time |

### Example Data

```json
{
  "id": "550e8400-e29b-41d4-a716-446655440000",
  "name": "John Doe",
  "email": "john.doe@company.com",
  "position": "Software Engineer",
  "salary": 85000,
  "created_at": "2024-02-11T10:30:00+00:00"
}
```

---

## Manual Data Entry (Testing)

To add test data in Supabase dashboard:

1. Go to **Table Editor**
2. Click **employees** table
3. Click **Insert row** button
4. Fill in fields:
   - name: "Jane Smith"
   - email: "jane@example.com"
   - position: "Product Manager"
   - salary: 95000
5. Click **Save**
6. Row appears in table instantly

---

## Backup & Export

### Export Employee Data

1. Go to **Table Editor**
2. Click **employees** table
3. Click **CSV** dropdown at top right
4. Select format (CSV, JSON, etc.)
5. Data downloads to your computer

### Backup Database

Supabase automatically backs up daily. To enable more frequent backups:

1. Go to **Settings** → **Backups**
2. Choose backup frequency
3. Backups appear in **Backups** tab

---

## Security Best Practices

### Row Level Security (RLS)

We already enabled RLS with policies. These ensure:
- Users can only see employees in the system (not user data)
- Only authenticated users can access employees
- No cross-user data leakage

### API Keys

**public/anon key:** Used in frontend (safe to expose)
**secret/service key:** Used in backend (never expose)

We use the public key in the app - this is correct and secure.

### Future Improvements

For production, consider:

```sql
-- Restrict to only view, not modify (read-only)
DROP POLICY IF EXISTS "Allow authenticated users to insert employees" ON employees;
DROP POLICY IF EXISTS "Allow authenticated users to update employees" ON employees;
DROP POLICY IF EXISTS "Allow authenticated users to delete employees" ON employees;

-- Only allow read access
CREATE POLICY "Allow authenticated users to view employees" ON employees
  FOR SELECT
  USING (auth.role() = 'authenticated_user');
```

Then implement write operations through a backend server with admin authentication.

---

## Audit & Monitoring

### View Database Statistics

1. Go to **Settings** → **Database**
2. See database size and connections
3. Monitor usage

### Check Query Logs

1. Go to **Logs** → **API** or **Database**
2. See all API calls
3. Debug issues

---

## Scaling Considerations

### Large Datasets

If you have thousands of employees:

1. **Pagination:** Load 50 employees at a time
2. **Filtering:** Add WHERE clauses for search
3. **Indexing:** Already added index on email and created_at

Example query with filtering:

```javascript
// Only fetch employees from 2024
const { data } = await supabase
  .from('employees')
  .select('*')
  .gte('created_at', '2024-01-01')
  .order('created_at', { ascending: false })
  .limit(50)
```

### Archive Old Data

Archive employees:

```sql
-- Create archive table
CREATE TABLE employees_archive AS
  SELECT * FROM employees
  WHERE created_at < '2023-01-01';

-- Delete archived employees
DELETE FROM employees
WHERE created_at < '2023-01-01';
```

---

## Troubleshooting

### Table Won't Create

**Error:** "Relation already exists"
- Table already created
- Try DROP TABLE employees; before creating

### RLS Permission Denied

**Error:** "new row violates row-level security policy"
- Ensure user is authenticated
- Check policy syntax
- Run policy setup SQL again

### Can't Insert Data

**Causes:**
- Invalid email format
- salary is not a number
- User not authenticated

**Solution:**
1. Check data types
2. Verify authentication
3. Review error message in Supabase logs

### Queries Too Slow

**Solution:**
1. Check if indexes exist (SQL Editor)
2. Add more indexes:
   ```sql
   CREATE INDEX idx_employees_position ON employees(position);
   ```
3. Limit results:
   ```javascript
   .limit(50)  // Only get 50 rows
   ```

---

## Advanced Configuration

### Real-time Subscriptions

Monitor employee changes in real-time:

```javascript
// Listen for employee changes
const subscription = supabase
  .from('employees')
  .on('*', payload => {
    console.log('Change received!', payload)
  })
  .subscribe()
```

### Full-text Search

Enable full-text search on names:

```sql
-- Create search index
CREATE INDEX idx_employees_name_search ON employees USING gin(to_tsvector('english', name));
```

Then query:

```javascript
.textSearch('name', 'john')
```

---

## Reset Database (Development Only)

To completely reset during development:

```sql
-- WARNING: This deletes all data!
DROP TABLE IF EXISTS employees CASCADE;

-- Then run table creation SQL from Step 3 above
```

---

## Getting Help

### Supabase Documentation
- https://supabase.com/docs/guides/database
- https://supabase.com/docs/guides/api

### Community Support
- Supabase Discord
- Stack Overflow (tag: supabase)
- GitHub Issues

---

## Next Steps

1. ✅ Create employees table
2. ✅ Enable RLS policies
3. ✅ Create indexes
4. ⚙️ Add test data (optional)
5. 🚀 Connect from React app
6. 📊 Monitor in SQL Editor

**Your database is ready! Return to GETTING_STARTED.md to configure your React app.**
