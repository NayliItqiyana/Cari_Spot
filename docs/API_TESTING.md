# API Testing

## Health

```bash
curl http://localhost:3000/api/health
```

## Register

```bash
curl -X POST http://localhost:3000/api/auth/register ^
  -H "Content-Type: application/json" ^
  -d "{\"fullName\":\"User Test\",\"email\":\"user@example.com\",\"password\":\"password123\"}"
```

## Login

```bash
curl -X POST http://localhost:3000/api/auth/login ^
  -H "Content-Type: application/json" ^
  -d "{\"email\":\"user@example.com\",\"password\":\"password123\"}"
```

Salin `token` dari response login dan gunakan sebagai Bearer token.

## Places

```bash
curl http://localhost:3000/api/places
```

## Active check-in

```bash
curl http://localhost:3000/api/checkins/active ^
  -H "Authorization: Bearer TOKEN"
```

## Check-in

```bash
curl -X POST http://localhost:3000/api/checkins ^
  -H "Content-Type: application/json" ^
  -H "Authorization: Bearer TOKEN" ^
  -d "{\"placeId\":1}"
```

## Report

```bash
curl -X POST http://localhost:3000/api/reports/places/1/reports ^
  -H "Content-Type: application/json" ^
  -H "Authorization: Bearer TOKEN" ^
  -d "{\"crowdLevel\":\"SEPI\",\"socketAvailable\":\"Y\",\"wifiSpeed\":\"CEPAT\",\"wifiMbps\":25}"
```

## Checkout

```bash
curl -X POST http://localhost:3000/api/checkins/CHECKIN_ID/checkout ^
  -H "Authorization: Bearer TOKEN"
```

## Points

```bash
curl http://localhost:3000/api/points ^
  -H "Authorization: Bearer TOKEN"
```

```bash
curl http://localhost:3000/api/points/history ^
  -H "Authorization: Bearer TOKEN"
```
