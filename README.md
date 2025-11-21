# TaskFlow Full-Stack Project

## Backend
- Spring Boot + H2/MySQL
- Run: mvn spring-boot:run
- Port: 8080

## Frontend
- React + Vite
- Run: npm install
- Run: npm run dev
- Port: 5173
taskflow/
│
├── backend/            # Spring Boot project
│   ├── src/
│   ├── pom.xml
│   └── ...
│
├── frontend/           # React + Vite project
│   ├── src/
│   ├── package.json
│   └── ...
│
└── README.md
# TaskFlow - Full Stack Task Management System

This is a **Full Stack Task Management System** built with **Java Spring Boot** (Backend) and **React + Vite** (Frontend).  
It allows users to **create, list, delete tasks**, and can be extended for update/status features.

---

## Folder Structure

taskflow/
│
├── backend/ # Spring Boot project
├── frontend/ # React + Vite project
└── README.md


---

## Backend

- **Technology:** Java, Spring Boot, JPA/Hibernate, MySQL/H2  
- **Port:** 8080  
- **Run Backend:**

```bash
cd backend
mvn spring-boot:run
API Endpoints:

Method	Endpoint	Description
GET	/api/tasks	List all tasks
POST	/api/tasks	Create new task
PUT	/api/tasks/{id}	Update existing task
DELETE	/api/tasks/{id}	Delete task

CORS enabled for frontend port 5173.

cd frontend
npm install
npm run dev


