# Sto. Niño Student Access System

A comprehensive school management portal designed for Sto. Niño Elementary School. This system provides a unified platform for students, teachers, and administrators to manage academic records, attendance, and communications.

## Features

### 🎓 For Students
*   **Digital Student ID:** View your official ID with a dynamically generated QR code for verification.
*   **Grades (SF9):** Check your report card and academic performance.
*   **Attendance:** Monitor your daily attendance records.
*   **Clearance:** Track your clearance status for the school year.
*   **Profile Management:** Update your personal information and profile picture.

### 👩‍🏫 For Teachers & Faculty
*   **Class Registry (SF1):** Manage student masterlists and enrollment.
*   **Grading System:** Input and manage student grades.
*   **Attendance Sheet:** Record daily attendance for classes.
*   **Student Submissions:** Review and grade student assignments.
*   **Email Broadcast:** Send official announcements and alerts to parents/guardians via email.

### 🛡️ For Administrators
*   **User Management:** Create, approve, and manage user accounts and roles.
*   **Database Forge:** Direct access to view and manage database tables.
*   **Facilities:** Manage school facilities and their status.
*   **System Logs:** Monitor system activity and email broadcast logs.
*   **Full Access:** Administrators have access to all Teacher and Faculty features.

## Tech Stack
*   **Frontend:** React (Vite), Tailwind CSS, Lucide Icons
*   **Backend:** Node.js, Express.js
*   **Database:** SQLite
*   **Email:** Nodemailer (Gmail Service)

## Getting Started

### Prerequisites
*   Node.js (v18 or higher)
*   npm

### Installation

1.  Clone the repository.
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Set up environment variables in a `.env` file (optional for email):
    ```env
    EMAIL_USER=your-email@gmail.com
    EMAIL_PASS=your-app-password
    ```

### Running the Application

Start both the backend and frontend servers:

```bash
./run-all.sh
```

*   **Frontend:** http://localhost:3000
*   **Backend:** http://localhost:3001

## Roles
*   **Student:** Access personal academic records.
*   **Teacher:** Manage classes and grades.
*   **Admin:** Full system control (Merged Registrar & Admin roles).
*   **Transferee:** Apply for enrollment.

## License
[MIT](LICENSE)
