# CareerHub 
### Home
<img width="1880" height="851" alt="image" src="https://github.com/user-attachments/assets/7aa5330d-7032-40cd-97a2-02199ecad813" />

### Search for Personnel
<img width="1878" height="847" alt="image" src="https://github.com/user-attachments/assets/c5e66ca4-9a41-4dc2-8331-21b029f1efa1" />

### Upload
<img width="1075" height="921" alt="image" src="https://github.com/user-attachments/assets/dd173feb-7d43-4c84-85b5-87cdc73a7a3b" />


**A Job Recruitment and Talent Search Platform**

CareerHub is a web application developed to connect job seekers and employers through a centralized platform. Users can create profiles, upload resumes (CVs), explore job opportunities, and find positions that match their skills and qualifications.

This project focuses not only on frontend development but also on backend engineering, API design, service communication, security, and system architecture.

---

## Project Overview

CareerHub aims to make the recruitment and talent search process more convenient through two main capabilities:

- **For Job Seekers:** Create profiles and upload CVs.

The system is designed with a focus on scalability, maintainability, and separation of responsibilities between services.

## System Architecture

CareerHub follows a service-oriented architecture by separating system operations into multiple services, with an API Gateway acting as the central point for managing and forwarding requests to different backend services.

### Architecture Diagram

<img width="1348" height="692" alt="image" src="https://github.com/user-attachments/assets/bc65934e-9733-47d4-be6e-0745891e482f" />


### ER Diagram CareerHub
<img width="1006" height="782" alt="Data" src="https://github.com/user-attachments/assets/6b0bd953-7a84-4dd4-9435-4cc200544a23" />



### Architecture Components

| Component | Responsibility |
|---|---|
| CareerHub | Main application for job seekers and employers |
| Nginx | Distributes incoming requests and acts as a Load Balancer |
| API Gateway | Centralizes API routing, handles requests, and validates data before forwarding requests to backend services |
| History Service | Handles history-related operations |
| ShowData Service | Handles data retrieval and display |
| Upload Service | Handles data and file upload operations |
| User Service | Handles user-related operations |
| PostgreSQL | Relational database used by History, ShowData, and Upload services |

This architecture separates the responsibilities of the frontend, API Gateway, backend services, and databases, making the application easier to maintain and extend.

## Technology Stack

### Frontend
- React
- TypeScript
- Tailwind CSS
- React Router
- Vite

### Backend
- Node.js
- Express.js
- TypeScript
- Python
- FastAPI

### Database & Storage
- PostgreSQL
- MySQL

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

## Key Features

### 1. User Authentication

- User registration and login.
- JWT-based authentication.
- Password hashing using Bcrypt before storage.
- Access Token management through cookies.

### 2. CV Management

- Upload and store CV information.
- Associate uploaded files with corresponding database records.

### 3. Job Management

- Create and manage job postings.
- Store job details such as job title, salary, location, and required skills.
- Retrieve job listings for job seekers to explore.

### 4. Job Search & Filtering

The job filtering system is being developed with the following capabilities:

- Job Type
- Location
- Salary 
- Work Mode
- Multiple filters in a single request
- Pagination and Sorting

### 5. API Gateway

- Centralized API routing.
- Forward client requests to backend services.
- Validate incoming request data.
- Apply Rate Limiting to prevent excessive requests.

### 6. Load Balancing

- Use Nginx as a Reverse Proxy and Load Balancer.
- Distribute incoming requests from the CareerHub application to the API Gateway.
- Provide a centralized entry point for backend communication.

---

## Getting Started

### Prerequisites

Make sure the following tools are installed:

- Node.js
- npm
- Python
- PostgreSQL
- MySQL
- Nginx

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

### Backend Installation

The backend consists of Node.js/Express and Python/FastAPI services. Each service must be installed and started separately.

**1. Install Node.js Backend Dependencies**

Navigate to the API Gateway or Node.js service directory:

```bash
# Navigate to the backend service directory
cd <backend-directory>

# Install dependencies
npm install
```

**2. Install Python Backend Dependencies**

Navigate to the FastAPI service directory:

```bash
# Navigate to the Python service directory
cd <python-service-directory>

# Create a virtual environment
python -m venv venv

# Activate a virtual environment (Windows)
venv\Scripts\activate

# Activate a virtual environment (macOS / Linux)
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt
```
---
# Link Git

### WarehouseManager
[WarehouseManager](https://github.com/Lapat112/WarehouseManager)

### Load-balancer
[Load-balancer](https://github.com/Lapat112/Load-balancer)

### API-Gateway
[API-Gateway](https://github.com/Lapat112/API-Gateway)

### ShowData
[ShowData](https://github.com/Lapat112/ShowData)

### Upload
[Upload](https://github.com/Lapat112/Upload)

### History
[History](https://github.com/Lapat112/History)

# Next Version

<img width="1269" height="547" alt="image" src="https://github.com/user-attachments/assets/ba5dae30-9903-4736-acdf-b8b7e8bffad0" />
