# Student Management System - Setup Instructions

## Issues Fixed

### 1. Database Connection

- Using H2 in-memory database (configured in `application.properties`)
- Added debug logging to track SQL queries
- H2 Console enabled at: http://localhost:8080/h2-console
  - JDBC URL: `jdbc:h2:mem:studentdb`
  - Username: `sa`
  - Password: (leave empty)

### 2. Student Addition Issue

- Added `@JsonManagedReference` and `@JsonBackReference` to prevent circular reference errors
- Added better error handling in frontend
- Added success/error alerts

### 3. Combined Marksheet

- New endpoint: `GET /api/students/{studentId}/marksheet/combined`
- Shows all terms (Quarterly, Half Yearly, Final) that have data
- Added "Complete Marksheet" button in the UI

### 4. Tailwind CSS Configuration

- Fixed `tailwind.config.cjs` to include `index.html`
- Using Tailwind CSS v4 with PostCSS

## How to Run

### Backend (Spring Boot)

```bash
cd student-Management
./mvnw spring-boot:run
```

The backend will start on: http://localhost:8080

### Frontend (React + Vite)

```bash
cd studentmgmt
npm install
npm run dev
```

The frontend will start on: http://localhost:5173

## Testing the Application

1. **Start Backend First**: Make sure Spring Boot is running
2. **Start Frontend**: Then start the Vite dev server
3. **Add a Student**:

   - Click "Add Student"
   - Fill in Name, Roll Number, and Class
   - Click "Add Student" button
   - You should see a success message

4. **Add Marks**:

   - Click "Add Marks" for a student
   - Enter Subject name (e.g., "Mathematics")
   - Select Term (Quarterly/Half Yearly/Final)
   - Enter marks (0-100)
   - Click "Add Marks"

5. **View Marksheet**:
   - **Complete Marksheet**: Shows all available terms
   - **Quarterly**: Shows only quarterly exam
   - **Half Yearly**: Shows only half yearly exam
   - **Final**: Shows only final exam

## Troubleshooting

### If Student Addition Fails:

1. Check browser console (F12) for errors
2. Check backend logs for SQL errors
3. Verify backend is running on port 8080
4. Check API_URL in App.jsx is correct

### If Tailwind CSS Not Working:

```bash
cd studentmgmt
npm install
rm -rf node_modules/.vite
npm run dev
```

### If Database Issues:

- The database is in-memory, so data is lost on restart
- Access H2 Console at http://localhost:8080/h2-console to verify data
- Check application.properties for correct H2 configuration

## API Endpoints

- `GET /api/students` - Get all students
- `POST /api/students` - Add new student
- `POST /api/students/{id}/marks` - Add marks for a student
- `GET /api/students/{id}/marksheet?term={TERM}` - Get specific term marksheet
- `GET /api/students/{id}/marksheet/combined` - Get combined marksheet with all terms

## Database Schema

### Student Table

- id (Long)
- name (String)
- rollNumber (String)
- className (String)

### Mark Table

- id (Long)
- student_id (Long, FK)
- subject (String)
- quarterlyMarks (Integer)
- halfYearlyMarks (Integer)
- finalMarks (Integer)
- UNIQUE constraint on (student_id, subject)
