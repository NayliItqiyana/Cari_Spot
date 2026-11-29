# Cari Spot Backend

REST API untuk Cari Spot menggunakan Node.js, Express.js, dan Oracle Database melalui `node-oracledb` Thin Mode.

## Requirements

- Node.js 20+
- Oracle Database XE 21c
- Database schema Cari Spot sudah dibuat dari SQL project

## Setup

```bash
npm install
copy .env.example .env
```

Isi `.env` dengan credential Oracle lokal. Jangan commit `.env`.

Contoh connect string yang umum untuk XE 21c:

```text
localhost:1521/XEPDB1
```

Sesuaikan dengan konfigurasi Oracle kalian.

## Run

```bash
npm run dev
```

Health check:

```bash
curl http://localhost:3000/api/health
```

## Endpoint

- POST `/api/auth/register`
- POST `/api/auth/login`
- GET `/api/auth/me`
- GET `/api/places`
- GET `/api/places/:id`
- GET `/api/places/:id/status`
- GET `/api/checkins/active`
- POST `/api/checkins`
- POST `/api/checkins/:id/checkout`
- POST `/api/reports/places/:placeId/reports`
- GET `/api/points`
- GET `/api/points/history`

Business rule laporan dan checkout tetap memanfaatkan stored procedure Oracle.
