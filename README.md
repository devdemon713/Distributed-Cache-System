# Distributed Cache System

A distributed caching application built with Node.js and Redis that caches API responses efficiently using a master-replica Redis architecture, deployable via Docker Compose or Kubernetes.

**Repository:** [devdemon713/Distributed-Cache-System](https://github.com/devdemon713/Distributed-Cache-System)

## Tech Stack

- **Backend:** Node.js 18 + Express.js
- **Cache:** Redis (Master-Replica)
- **Load Balancer:** Nginx
- **Container:** Docker & Kubernetes

## Quick Start

### Clone Repository
```bash
git clone https://github.com/devdemon713/Distributed-Cache-System.git
cd Distributed-Cache-System
```

### Option 1: Run with Docker Compose

```bash
docker-compose up --build
```

Access at: **http://localhost:8080/data**

Stop: `docker-compose down`

### Option 2: Deploy to Kubernetes (Minikube)

#### Build Image
```bash
minikube image build -t distributed-cache-app:latest .
```

#### Deploy All Services
```bash
kubectl apply -f redis-master.yaml
kubectl apply -f redis-master-service.yaml
kubectl apply -f redis-replica.yaml
kubectl apply -f web-deployment.yaml
kubectl apply -f web-service.yaml
```

#### Access Application
```bash
kubectl port-forward svc/web-app 3000:3000
```

Access at: **http://localhost:3000/data**

#### View Logs
```bash
kubectl get pods
kubectl logs -f deployment/web-app
```

#### Clean Up
```bash
kubectl delete -f web-deployment.yaml
kubectl delete -f web-service.yaml
kubectl delete -f redis-master.yaml
kubectl delete -f redis-master-service.yaml
kubectl delete -f redis-replica.yaml
```

## API Endpoint

**GET /data** - Fetches posts with intelligent caching (60-second TTL)

Response:
```json
{
  "source": "cache|api",
  "data": [...]
}
```

## Project Structure

```
├── server.js              # Express server
├── package.json           # Dependencies
├── Dockerfile             # Container image
├── docker-compose.yml     # Docker Compose setup
├── nginx.conf             # Load balancer config
├── web-deployment.yaml    # Kubernetes deployment (3 replicas)
├── web-service.yaml       # Kubernetes service
├── redis-master.yaml      # Redis master pod
├── redis-master-service.yaml   # Redis service
└── redis-replica.yaml     # Redis replica pod
```

## How It Works

1. Request comes to `/data` endpoint
2. Server checks Redis cache
3. **Cache Hit:** Returns cached data immediately
4. **Cache Miss:** Fetches from API, caches for 60 seconds, returns data
5. Reduces API calls and improves response time

