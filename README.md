# 🔐 Contact Dashboard Security

A modern and secure **Contact Dashboard** built using **Spring Boot**, **Spring Security**, **Thymeleaf**, **MySQL**, and **Fetch API**. The application provides secure authentication, role-based authorization, and a responsive dashboard that dynamically loads contact data from the database.

---

## 📌 Project Overview

This project demonstrates how to build a secure web application using Spring Security with custom authentication. Users must log in before accessing the dashboard, where contact requests are displayed dynamically using the Fetch API.

---

## ✨ Features

- 🔐 Secure Login using Spring Security
- 🔑 BCrypt Password Encryption
- 👤 Custom User Authentication
- 🛡️ Role-Based Authorization (ADMIN)
- 🚪 Secure Logout
- 📊 Interactive Dashboard
- 📋 Contact Management
- 🌐 REST API Integration
- ⚡ Dynamic Data Loading using Fetch API
- 🔍 Live Search Functionality
- 💾 MySQL Database Integration
- 🎨 Modern Responsive UI

---

## 🛠️ Tech Stack

### Backend
- Java 21
- Spring Boot
- Spring MVC
- Spring Security
- Spring Data JPA

### Frontend
- HTML5
- CSS3
- JavaScript
- Thymeleaf
- Fetch API

### Database
- MySQL

### Tools
- IntelliJ IDEA
- Maven
- Git
- GitHub
- Postman

---

# 📂 Project Structure

```
contact-dashboard-security
│
├── src
│   ├── main
│   │   ├── java
│   │   │   ├── config
│   │   │   ├── controller
│   │   │   ├── entity
│   │   │   ├── repository
│   │   │   ├── service
│   │   │   └── ContactDashboardSecurityApplication.java
│   │   │
│   │   ├── resources
│   │   │   ├── static
│   │   │   │   ├── css
│   │   │   │   └── js
│   │   │   ├── templates
│   │   │   └── application.properties
│
├── screenshots
├── pom.xml
└── README.md
```

---

# ⚙️ Installation

### Clone Repository

```bash
https://github.com/Devanshi08-pandey/contact-dashboard-security.git
```

### Navigate to Project

```bash
cd contact-dashboard-security
```

### Configure Database

Update `application.properties`

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/contact_dashboard
spring.datasource.username=YOUR_USERNAME
spring.datasource.password=YOUR_PASSWORD
```

### Run the Project

```bash
mvn spring-boot:run
```

Open:

```
http://localhost:8080/login
```

---

# 🔐 Authentication

The application uses:

- Spring Security
- BCrypt Password Encoder
- Custom UserDetailsService
- Role-Based Authorization

Only authenticated users with the **ADMIN** role can access the dashboard.

---

# 🌐 REST API

## Get Contacts

```
GET /api/contacts
```

Returns all contact records in JSON format.

Example Response

```json
[
  {
    "id":1,
    "name":"Devanshi Pandey",
    "email":"devanshi@gmail.com",
    "message":"This is Task 3"
  }
]
```

---

# ⚡ Fetch API

The dashboard does not reload the page to display contacts.

Instead, JavaScript calls

```javascript
fetch("/api/contacts")
```

and dynamically populates the table using the returned JSON data.

---

# 📸 Screenshots

## 🔐 Login Page

![Login Page](screenshots/login-page.png)

---

## ❌ Invalid Login

![Invalid Login](screenshots/invalid-login.png)

---

## 📊 Dashboard

![Dashboard](screenshots/dashboard.png)

---

## 🌐 Fetch API

![Fetch API](screenshots/fetch-api.png)

---

## 🔍 Live Search

![Search Feature](screenshots/search-feature.png)

---

## 🚪 Logout

![Logout](screenshots/logout.png)

---

## 💾 Database

![Database](screenshots/database.png)

---

## ▶️ Application Code

![Application Running](screenshots/program.png)

---

# 🔄 Application Workflow

```
User
   │
   ▼
Login Page
   │
   ▼
Spring Security Authentication
   │
   ▼
BCrypt Password Verification
   │
   ▼
Dashboard
   │
   ▼
Fetch API
   │
   ▼
REST Controller
   │
   ▼
JPA Repository
   │
   ▼
MySQL Database
```

---

# 🚀 Future Improvements

- CRUD Operations
- Pagination
- Sorting
- User Registration
- Profile Management
- Dashboard Analytics
- Email Notifications

---

# 👩‍💻 Author

**Devanshi Pandey**

🎓 B.Tech Computer Science Engineering

🔗 GitHub:
https://github.com/Devanshi08-pandey

🔗 LinkedIn:
https://www.linkedin.com/in/devanshi08/

---

## ⭐ If you found this project useful, consider giving it a Star!