# Control de Gastos Personales

App full stack para registrar ingresos y gastos por categoría y visualizar
resúmenes mensuales con gráficas.

## Stack
- Backend: Java 21, Spring Boot, Spring Security, JWT, PostgreSQL
- Frontend: Next.js, Tailwind CSS, Recharts
- Infra: Docker Compose

## Cómo correrlo local (Día 1)
```bash
docker compose up -d
# Base de datos en localhost:5432 (control_gastos / postgres / postgres)
# Backend (cuando esté listo): mvn spring-boot:run  -> http://localhost:8080
```

## Funcionalidades (MVP)
- Auth JWT, CRUD categorías y movimientos, dashboard mensual,
  gráficas por categoría y últimos 6 meses, presupuesto mensual.
