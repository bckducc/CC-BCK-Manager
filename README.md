# BCK Manager

Monorepo quản lý căn hộ gồm React/Vite ở `frontend` và Node.js/Express ở `backend`.

## Yêu cầu

- Node.js 22 trở lên
- npm 10 trở lên
- MySQL đang chạy

## Cài đặt

Từ thư mục gốc của project:

```bash
npm install
```

Tạo cấu hình backend:

```powershell
Copy-Item backend/.env.example backend/.env
```

Sau đó cập nhật thông tin MySQL và `JWT_SECRET` trong `backend/.env`.

## Chạy development

```bash
npm run dev
```

Lệnh trên chạy đồng thời:

- Frontend: http://localhost:5173
- Backend: http://localhost:5000
- API: http://localhost:5000/api/v1
- Health check: http://localhost:5000/health

Frontend gọi `/api` qua Vite proxy trong development nên không cần hard-code địa chỉ backend. Khi deploy tách domain, đặt `VITE_API_BASE_URL` trong môi trường build frontend.

## Scripts chính

| Lệnh | Chức năng |
| --- | --- |
| `npm run dev` | Chạy frontend và backend cùng lúc |
| `npm run dev:frontend` | Chỉ chạy frontend |
| `npm run dev:backend` | Chỉ chạy backend |
| `npm run build` | Kiểm tra backend và build frontend production |
| `npm run lint` | Chạy lint cho các workspace có cấu hình |
| `npm test` | Chạy backend test một lần |
| `npm run test:watch` | Chạy backend test ở watch mode |
| `npm run test:coverage` | Chạy test kèm coverage |
| `npm run clean` | Xóa output build/test |
| `npm start` | Chạy backend production |

## Cấu trúc

```text
bck-manager/
├── backend/                 # Express API, database, business logic
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── database/
│   │   ├── middleware/
│   │   ├── routes/
│   │   ├── services/
│   │   └── server.js
│   ├── .env.example
│   └── package.json
├── frontend/                # React + TypeScript + Vite
│   ├── src/
│   │   ├── components/
│   │   ├── hooks/
│   │   ├── layouts/
│   │   ├── modules/
│   │   ├── services/
│   │   ├── store/
│   │   └── types/
│   ├── .env.example
│   └── package.json
├── .editorconfig
├── .gitignore
├── .nvmrc
├── scripts/dev.mjs         # Điều phối hai dev server và graceful shutdown
├── package-lock.json        # Lockfile duy nhất của workspace
└── package.json             # Điều phối toàn monorepo
```

Dependency dùng chung được cài từ root. Không chạy `npm install` riêng trong từng workspace để tránh nhiều lockfile lệch phiên bản.
