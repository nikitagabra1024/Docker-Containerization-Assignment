
# Docker Containerization Assignment

## Project Overview

This project demonstrates the containerization of a full-stack web application using Docker and Docker Compose.

The application consists of a Node.js and Express frontend and a Python Flask backend.

The frontend displays a Student Information Form. When the user submits the form, the data is sent to the Flask backend, which processes the information and returns a response.

## Technologies Used

- Node.js
- Express.js
- Python
- Flask
- HTML
- Docker
- Docker Compose
- Docker Hub
- Git and GitHub

## Project Structure

```text
Docker_Nikita/
│
├── frontend/
│   ├── views/
│   │   └── index.html
│   ├── server.js
│   ├── package.json
│   ├── package-lock.json
│   ├── Dockerfile
│   └── .dockerignore
│
├── backend/
│   ├── app.py
│   ├── requirements.txt
│   ├── Dockerfile
│   └── .dockerignore
│
├── screenshots/
├── docker-compose.yaml
├── .gitignore
└── README.md
```

## Application Features

- Student Information Form with Name, Email, and Message fields.
- Express.js handles form submission.
- Flask backend processes submitted data.
- Frontend and backend run in separate Docker containers.
- Docker Compose manages both services.
- Both containers communicate through a shared Docker network.

## Docker Configuration

Separate Dockerfiles are created for the frontend and backend.

- Frontend uses the Node.js base image.
- Backend uses the Python base image.
- Docker Compose builds and runs both services together.
- A shared bridge network enables communication between the containers.

## How to Run the Project

### Prerequisites

- Docker Desktop
- Git

### 1. Clone the Repository

```bash
git clone <YOUR_GITHUB_REPOSITORY_URL>
```

### 2. Navigate to the Project Folder

```bash
cd Docker-Containerization-Assignment
```

### 3. Build and Start the Containers

```bash
docker compose up --build
```

### 4. Open the Application

Open the following URL in your browser:

http://localhost:3000

### 5. Stop the Containers

```bash
docker compose down
```

## Application Ports

| Service | Port |
|---|---|
| Frontend | 3000 |
| Backend | 5000 |

## Docker Hub Images

The Docker images are published on Docker Hub.

| Service | Docker Hub Repository |
|---|---|
| Frontend | [docker-frontend](https://hub.docker.com/r/nikita1024/docker-frontend) |
| Backend | [docker-backend](https://hub.docker.com/r/nikita1024/docker-backend) |

### Pull Docker Images

Frontend:

```bash
docker pull nikita1024/docker-frontend:latest
```

Backend:

```bash
docker pull nikita1024/docker-backend:latest
```

## Conclusion

This project demonstrates how to containerize a full-stack application using Docker. Docker Compose is used to manage multiple containers and establish communication between the frontend and backend.

The application was successfully built and tested using Docker containers. Both Docker images were also uploaded to Docker Hub.

---

**Developed by:** Nikita Gabra

**Project:** Docker Containerization Assignment
