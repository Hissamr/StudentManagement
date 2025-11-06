# Student Management System

A full-stack web application for managing student information and marksheets with support for multiple exam terms (Quarterly, Half Yearly, and Final).

## 🚀 Features

- ✅ Add and manage student records
- ✅ Add marks for different exam terms (Quarterly, Half Yearly, Final)
- ✅ View comprehensive marksheet with all terms
- ✅ Automatic calculation of totals and maximum marks
- ✅ Clean and responsive UI with Tailwind CSS
- ✅ In-memory H2 database for quick setup

## 🛠️ Technology Stack

### Backend

- **Spring Boot 3.5.7** - Java framework
- **Spring Data JPA** - Database operations
- **H2 Database** - In-memory database
- **Lombok** - Reduce boilerplate code
- **Maven** - Build tool

### Frontend

- **React 19** - UI library
- **Vite** - Build tool and dev server
- **Tailwind CSS 4** - Styling
- **ES6+** - Modern JavaScript

## 📋 Prerequisites

- Java 21 or higher
- Node.js 18+ and npm
- Git

## 🔧 Installation & Setup

### 1. Clone the Repository

```bash
git clone <your-repo-url>
cd StudentManagement
```

### 2. Backend Setup

```bash
cd student-Management
./mvnw clean install
./mvnw spring-boot:run
```

The backend will start on: **http://localhost:8080**

### 3. Frontend Setup

Open a new terminal:

```bash
cd studentmgmt
npm install
npm run dev
```

The frontend will start on: **http://localhost:5173**

## 💡 Usage

### Adding Students

1. Click **"Add Student"** button
2. Fill in Name, Roll Number, and Class
3. Click **"Add Student"** to save

### Adding Marks

1. Click **"Add Marks"** for a student
2. Enter Subject name (e.g., Mathematics, Science)
3. Select the exam term (Quarterly/Half Yearly/Final)
4. Enter marks (0-100)
5. Click **"Add Marks"** to save

### Viewing Marksheet

- Click **"View Marksheet"** to see a comprehensive marksheet
- The marksheet displays all available terms with:
  - Individual subject scores
  - Total marks obtained
  - Maximum possible marks

## 🗄️ Database

The application uses H2 in-memory database. Data is reset on application restart.

**H2 Console Access:**

- URL: http://localhost:8080/h2-console
- JDBC URL: `jdbc:h2:mem:studentdb`
- Username: `sa`
- Password: (leave empty)

## 📁 Project Structure

```
StudentManagement/
├── student-Management/          # Spring Boot Backend
│   ├── src/main/java/
│   │   └── com/hissam/student_management/
│   │       ├── controller/      # REST Controllers
│   │       ├── service/         # Business Logic
│   │       ├── model/           # Entity Classes
│   │       ├── dto/             # Data Transfer Objects
│   │       └── repository/      # JPA Repositories
│   ├── src/main/resources/
│   │   └── application.properties
│   └── pom.xml
├── studentmgmt/                 # React Frontend
│   ├── src/
│   │   ├── App.jsx              # Main Component
│   │   ├── main.jsx             # Entry Point
│   │   └── index.css            # Tailwind CSS
│   ├── package.json
│   └── vite.config.js
└── README.md
```

## 🔌 API Endpoints

| Method | Endpoint                                | Description            |
| ------ | --------------------------------------- | ---------------------- |
| GET    | `/api/students`                         | Get all students       |
| POST   | `/api/students`                         | Add new student        |
| POST   | `/api/students/{id}/marks`              | Add marks for student  |
| GET    | `/api/students/{id}/marksheet/combined` | Get complete marksheet |

## 🎨 UI Features

- Responsive design
- Color-coded buttons for different actions
- Real-time form validation
- Success/Error notifications
- Professional marksheet layout

## 🐛 Troubleshooting

### Backend Issues

- Ensure Java 21 is installed: `java -version`
- Check if port 8080 is available
- Review logs for SQL errors

### Frontend Issues

- Clear node_modules and reinstall: `rm -rf node_modules && npm install`
- Clear Vite cache: `rm -rf node_modules/.vite`
- Check if backend is running on port 8080

### Database Issues

- Data is lost on restart (in-memory database)
- Access H2 console to verify data

## 📝 License

This project is open source and available for educational purposes.

## 👤 Author

Hissam

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!
