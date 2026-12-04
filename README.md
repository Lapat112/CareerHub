# CareerHub 🚀

**A Job Recruitment Platform with a Microservices-Based Backend Architecture**

CareerHub is a web application designed to connect job seekers and employers through a centralized recruitment platform. Users can create profiles, upload resumes (CVs), explore job opportunities, and search for suitable positions.

The project focuses not only on frontend development but also on backend engineering, API design, service communication, security, and system architecture.

---

## 📌 Project Overview

CareerHub aims to simplify the recruitment process by providing two main capabilities:

- **For Job Seekers:** Create a profile, upload a CV, and explore available job opportunities.
- **For Employers:** Publish job positions and find potential candidates based on their qualifications and skills.

The system is being developed with a focus on scalability, maintainability, and separation of responsibilities between services.

## 🏗️ System Architecture

CareerHub uses a service-oriented architecture with an API Gateway and multiple backend services.

### Architecture Diagram

```mermaid
flowchart TD
    A[Client / React Application] --> B[Nginx Load Balancer]
    B --> C1[API Gateway 1 : 8001]
    B --> C2[API Gateway 2 : 8002]
    B --> C3[API Gateway 3 : 8003]
    C1 --> D[Backend Services]
    C2 --> D
    C3 --> D
    D --> E1[FastAPI Service]
    D --> E2[FastAPI Service]
    D --> E3[FastAPI Service]
    E1 --> F[(PostgreSQL)]
    E2 --> F
    E3 --> F
    C1 --> G[File Upload Service]
    G --> H[Supabase Storage]
```

### Architecture Components

| Component        | Responsibility                               |
| ---------------- | -------------------------------------------- |
| React Frontend   | User interface and client-side interactions  |
| Nginx            | Load balancing and request distribution      |
| API Gateway      | Centralized API routing and request handling |
| FastAPI Services | Backend business logic and data processing   |
| PostgreSQL       | Relational database for application data     |
| Supabase Storage | File and CV document storage                 |

The architecture separates the frontend, gateway, backend services, and storage to make the system easier to maintain and extend.

## 🛠️ Technology Stack

### Frontend

- React
- TypeScript
- Tailwind CSS
- React Router
- Axios
- Vite

### Backend

- Node.js
- Express.js
- TypeScript
- Python
- FastAPI

### Database & Storage

- PostgreSQL
- Supabase Storage

### Infrastructure & Security

- Nginx
- API Gateway
- Load Balancing
- JWT Authentication
- Bcrypt Password Hashing
- CORS
- Helmet
- Express Rate Limit
- Input Validation

## ✨ Key Features

### 1. User Authentication

- User login and authentication.
- JWT-based authentication.
- Secure password hashing with Bcrypt.
- Cookie-based access token handling.

### 2. CV Management

- Submit personal information and professional details.
- Upload CV information.
- Store CV documents using Supabase Storage.
- Associate uploaded files with application records.

### 3. Job Management

- Create and manage job postings.
- Store job information such as job title, salary, location, and required skills.
- Retrieve job listings for job seekers.

### 4. Job Search & Filtering

The planned filtering system supports:

- Job Type
- Location
- Salary Range
- Work Mode
- Multiple filters in a single request
- Pagination and Sorting

### 5. API Gateway

- Centralized API routing.
- Forward client requests to backend services.
- Request validation.
- CORS configuration.
- Security headers using Helmet.
- Rate limiting to control excessive requests.

### 6. Load Balancing

- Nginx as a reverse proxy and load balancer.
- Multiple API Gateway instances.
- Designed to distribute incoming requests across Gateway instances.

---

## 🔐 Security Considerations

Security is considered throughout the development process.

- **Password Hashing:** Bcrypt is used to hash passwords before storing them.
- **JWT Authentication:** Tokens are used to authenticate requests.
- **Input Validation:** Validate incoming data before processing it.
- **Rate Limiting:** Limit repeated requests to reduce abuse.
- **CORS:** Control which origins are allowed to access the API.
- **Parameterized SQL Queries:** Use parameterized queries to reduce SQL injection risks.
- **Environment Variables:** Keep sensitive configuration and credentials outside source code.

## 🧠 Engineering Challenges & Decisions

### Migrating User Identification from Integer IDs to UUID

During development, the user identification system was changed from integer-based IDs to UUIDs to improve identifier design and avoid exposing sequential identifiers.

This introduced a database migration challenge because existing records were already stored using integer IDs.

The solution involved introducing a UUID column and migrating existing records while maintaining data relationships.

**Key lesson:** Database schema and identifier strategies should be considered early in system design, especially when an application is expected to grow.

### Separating Application Responsibilities

As the project expanded, the backend was organized into separate services instead of keeping all application logic in a single server.

This approach helps isolate responsibilities and makes individual services easier to maintain and extend.

---

## 🚧 Development Roadmap

CareerHub is an ongoing development project. The following improvements are being explored or implemented:

- [x] React frontend foundation
- [x] API Gateway implementation
- [x] Backend service communication
- [x] PostgreSQL integration
- [x] JWT authentication foundation
- [x] CV data submission
- [x] CV file upload integration
- [ ] Complete CV file-to-database association
- [ ] Complete job filtering business logic
- [ ] Gateway health monitoring
- [ ] Improve load balancing and failure handling
- [ ] Redis for distributed rate limiting and caching
- [ ] Docker containerization
- [ ] Kubernetes orchestration
- [ ] CI/CD pipeline
- [ ] AI-powered CV analysis

*The roadmap reflects the project's development direction. Features may change as implementation progresses.*

## 💻 Getting Started

### Prerequisites

Make sure you have installed:

- Node.js
- npm
- Python
- PostgreSQL

Additional services such as Nginx and Supabase are required for the corresponding backend and storage workflows.

### Frontend Installation

```bash
# Clone the repository
git clone https://github.com/Lapat112/careerhub.git

# Navigate to the project directory
cd careerhub

# Install dependencies
npm install

# Start the development server
npm run dev
```

The frontend development server will display its local URL in the terminal.

### Environment Configuration

Configure the required environment variables for each service before running the application.

Do not commit `.env` files, database passwords, JWT secrets, or Supabase service-role keys to the repository.

## 🎯 Project Goals

The main goal of CareerHub is to gain practical experience in designing and developing a backend system beyond basic CRUD operations.

Key learning objectives include:

- Designing RESTful APIs.
- Building API Gateway architecture.
- Managing communication between backend services.
- Designing relational databases.
- Implementing authentication and authorization.
- Applying backend security practices.
- Understanding load balancing and service availability.
- Designing systems with scalability and maintainability in mind.

## 👨‍💻 Developer

**Lapat**

GitHub: [@Lapat112](https://github.com/Lapat112)

Project Repository: [CareerHub](https://github.com/Lapat112/careerhub)

---

*CareerHub is a personal software engineering project focused on full-stack development and backend system architecture.*

      
    
