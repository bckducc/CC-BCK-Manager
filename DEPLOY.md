# Deploy Guide

Repo nay phu hop nhat voi 2 cach deploy:

1. Frontend tren Vercel, backend + MySQL tren Railway
2. Tat ca tren 1 VPS Ubuntu voi Nginx + PM2 + MySQL

## 1. Vercel + Railway

### Frontend (Vercel)

- Import repo vao Vercel
- Chon `Root Directory = frontend`
- Build command: `npm run build`
- Output directory: `dist`
- Them bien moi truong:

```env
VITE_API_BASE_URL=https://your-backend-domain
```

File `frontend/vercel.json` da duoc them de React Router khong bi 404 khi refresh.

### Backend (Railway)

- Tao 1 service moi tu repo nay
- Chon `Root Directory = backend`
- Start command: `npm start`
- Tao them MySQL database trong cung project Railway
- Gan cac bien moi truong backend:

```env
DB_HOST=${{MySQL.MYSQLHOST}}
DB_PORT=${{MySQL.MYSQLPORT}}
DB_USER=${{MySQL.MYSQLUSER}}
DB_PASSWORD=${{MySQL.MYSQLPASSWORD}}
DB_NAME=${{MySQL.MYSQLDATABASE}}
JWT_SECRET=replace_with_a_long_random_secret
JWT_EXPIRES_IN=7d
PORT=5000
NODE_ENV=production
CORS_ORIGIN=https://your-frontend-domain
```

Backend se tu tao database/schema neu tai khoan MySQL co quyen tao database va tao table.

## 2. 1 VPS Ubuntu

### Cai dat

```bash
sudo apt update
sudo apt install -y nginx mysql-server
curl -fsSL https://deb.nodesource.com/setup_22.x | sudo -E bash -
sudo apt install -y nodejs
sudo npm install -g pm2
```

### Chay project

```bash
git clone <repo-url>
cd cc-bck-manager
npm install
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env.production
```

Cap nhat:

- `backend/.env`
- `frontend/.env.production`

Gia tri frontend:

```env
VITE_API_BASE_URL=https://api.your-domain.com
```

Build frontend:

```bash
cd frontend
npm run build
```

Chay backend voi PM2:

```bash
cd ../backend
pm2 start src/server.js --name bck-manager-api
pm2 save
pm2 startup
```

### Nginx

Frontend:

```nginx
server {
    listen 80;
    server_name your-domain.com;

    root /path/to/repo/frontend/dist;
    index index.html;

    location / {
        try_files $uri /index.html;
    }
}
```

Backend:

```nginx
server {
    listen 80;
    server_name api.your-domain.com;

    location / {
        proxy_pass http://127.0.0.1:5000;
        proxy_http_version 1.1;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

Sau do cai SSL:

```bash
sudo apt install -y certbot python3-certbot-nginx
sudo certbot --nginx
```

## Luu y

- Frontend dang goi API qua `VITE_API_BASE_URL` trong production
- Backend health check: `/health`
- API base URL: `/api/v1`
- Repo hien co `backend/.env` that va truoc do chua co file example; da bo sung file example de deploy an toan hon
