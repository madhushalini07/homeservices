# homeservices

## CI/CD, Docker Compose and AWS Deployment

### 1) Local development with Docker Compose

Prerequisites: Docker Desktop

Commands:

```bash
docker compose up -d --build
# Frontend: http://localhost:3000
# Backend:  http://localhost:4000
```

You can override the MySQL root password via env: `MYSQL_ROOT_PASSWORD`.

### 2) GitHub Actions - Automated build & test

Workflows:
- `.github/workflows/ci.yml` runs on PRs and pushes to `main`.
  - Installs and builds the React frontend, runs tests
  - Builds Docker images for backend and frontend
  - Pushes images to GitHub Container Registry on `main`

### 3) Images in GitHub Container Registry (GHCR)

Images are tagged as:
- `ghcr.io/<owner>/<repo>/backend:latest`
- `ghcr.io/<owner>/<repo>/frontend:latest`

### 4) Production deployment on AWS EC2 with Docker Compose

Stack is defined in `deploy/compose.prod.yml` (MySQL, backend, frontend).

Set GitHub Secrets:
- `EC2_HOST`: public IP or DNS of the EC2 host (Ubuntu)
- `EC2_SSH_KEY`: private key content for `ubuntu` user
- `MYSQL_ROOT_PASSWORD`: production DB root password

The workflow `.github/workflows/deploy.yml` triggers after CI success on `main` and performs:
- rsync of the `deploy/` folder to the EC2 host
- `docker compose -f compose.prod.yml up -d` to pull and start images

On the EC2 host (run once):

```bash
sudo apt update && sudo apt install -y docker.io docker-compose-plugin
sudo usermod -aG docker ubuntu
mkdir -y ~/homeservices/deploy || true
logout && log back in
```

Ports exposed in production:
- Frontend: `80`
- Backend: `4000`

If you put a reverse proxy (e.g., ALB or NGINX) in front, adjust ports accordingly.

# homeservices
