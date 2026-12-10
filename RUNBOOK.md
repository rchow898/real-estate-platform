# Production Operations Runbook

## 1. Live Service Endpoints
- **Frontend Web App:** `http://<SERVER_IP>` (Port 80 -> NGINX Port 8080)
- **Backend REST API:** `http://<SERVER_IP>:5000/api`
- **Health Check Endpoint:** `http://<SERVER_IP>:5000/health`

## 2. Standard Deployment & Updates
To pull the latest merged changes from `main` and rebuild containers with minimal downtime:
```bash
git pull origin main
docker compose -f docker-compose.prod.yml up --build -d