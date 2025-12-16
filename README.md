# JIHC Courses Management System

This project is written in **Go (Golang)** and is designed to manage courses and clubs for **JIHC College**.

The system provides **two panels**:

- **Admin panel** — for administrators
- **User panel** — for regular users

The project uses **MySQL** as the main database and **Google Sheets** for additional data storage and export.

---

## 🚀 Features

### 👨‍💼 Administrator (Admin)

Administrators have full access to the system and can:

- Create clubs
- Edit clubs
- Delete clubs
- View the list of users who have joined each club

**Default admin credentials:**

```
Email: admin@mail.com
Password: passwordd
```

---

### 👤 User

Regular users can:

- Log in to the system
- View available clubs
- Join clubs

---

## 🛠 Technologies Used

- **Golang** — backend
- **MySQL** — primary database
- **Google Sheets API** — integration with Google Sheets
- **REST API** — client-server communication

---

## ⚙️ Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/akii1ira/jihc_clubs.git
cd your-repo-name
```

### 2. Install dependencies

```bash
go mod tidy
```

### 3. Configure environment variables

Example `.env` file:

```
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=jihc_courses
GOOGLE_SHEET_ID=your_sheet_id
GOOGLE_CREDENTIALS=credentials.json
```

### 4. Run the project

```bash
go run cmd/main.go
```

After starting, the server will be available at:

```
http://localhost:8080
```

---

## 📊 Google Sheets Integration

The project is integrated with **Google Sheets**, where data about clubs and participants can be stored or exported (depending on implementation).

To use Google Sheets integration:

- Create a Service Account in Google Cloud
- Download the `credentials.json` file
- Share the Google Sheet with the service account email

---

## 🔐 Security

- Passwords are stored in hashed form
- Role-based access control (admin / user)
- Protected endpoints for administrators

---
