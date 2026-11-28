# Control de Gastos Personales — Guía para terminarlo al 100% en 7 días

**Stack (el que ya sabes, sin aprender nada nuevo):**
Backend: Java + Spring Boot + Spring Security + JWT + PostgreSQL
Frontend: Next.js (React) + Tailwind CSS + Recharts (gráficas)
Todo con Docker Compose

**Objetivo:** App web donde un usuario registra ingresos/gastos por categoría y ve en un dashboard cuánto gastó en el mes y en qué.

---

## 1. MVP CERRADO (no agregues nada más)

Si agregas más, no lo terminas. Solo esto:

- [ ] Registro y login con JWT
- [ ] CRUD de categorías (nombre, color, icono/emoji)
- [ ] CRUD de movimientos: monto, descripción, categoría, fecha, tipo (gasto/ingreso)
- [ ] Dashboard: total ingresos del mes, total gastos del mes, balance
- [ ] Gráfica de gastos por categoría (donut)
- [ ] Gráfica de gastos últimos 6 meses (barras)
- [ ] Filtro por mes y por categoría
- [ ] Presupuesto mensual simple: el usuario pone un límite y ve % usado

**NO incluyas:** pagos reales, importación de bancos, app móvil, chat, etc.

## 2. Base de datos (3 tablas)

```sql
usuarios (id, nombre, email UNIQUE, password_hash, creado_en)
categorias (id, usuario_id FK, nombre, color, tipo) -- tipo: GASTO / INGRESO
movimientos (id, usuario_id FK, categoria_id FK, descripcion, monto NUMERIC(12,2), fecha DATE, tipo, creado_en)
```

Categorías por defecto al registrarse: Comida, Transporte, Vivienda, Servicios, Salud, Ocio, Compras, Sueldo, Otro.

## 3. API (endpoints)

```
POST /api/auth/register
POST /api/auth/login          -> devuelve JWT
GET  /api/categorias
POST /api/categorias
PUT  /api/categorias/{id}
DELETE /api/categorias/{id}

GET  /api/movimientos?mes=2026-11&categoriaId=1
POST /api/movimientos
PUT  /api/movimientos/{id}
DELETE /api/movimientos/{id}

GET  /api/dashboard/resumen?mes=2026-11
     -> { totalIngresos, totalGastos, balance, porCategoria: [...], ultimos6Meses: [...] }
GET  /api/usuarios/presupuesto  / PUT /api/usuarios/presupuesto
```

Todos menos register/login requieren `Authorization: Bearer <token>`.

## 4. Estructura del repo (monorepo)

```
control-gastos/
├── README.md
├── docker-compose.yml          # postgres + backend + frontend
├── backend/
│   ├── pom.xml
│   └── src/main/java/.../controlgastos/
│       ├── config/             # Security, JWT
│       ├── controller/         # Auth, Categoria, Movimiento, Dashboard
│       ├── dto/
│       ├── model/              # Usuario, Categoria, Movimiento
│       ├── repository/
│       └── service/
├── frontend/
│   ├── package.json
│   └── src/app/
│       ├── login/  register/
│       ├── dashboard/
│       ├── movimientos/
│       └── categorias/
└── docs/ (screenshots)
```

## 5. Plan día por día

**Día 1 — Base (3-4 hrs)**
- Crea repo en GitHub `control-gastos`, crea estructura de arriba
- `docker-compose.yml` solo con PostgreSQL, verifica que levanta
- Spring Boot con dependencias: Web, Data JPA, PostgreSQL, Security, JWT, Validation, Lombok
- Entidades + repositorios + `application.properties`

**Día 2 — Auth + Categorías**
- Register/login con BCrypt + JWT
- Al registrarse, crea categorías por defecto
- CRUD categorías protegido por JWT (solo ve las suyas)

**Día 3 — Movimientos + Dashboard**
- CRUD movimientos con validaciones (monto > 0, fecha no futura)
- Endpoint resumen: calcula totales con queries JPQL
- Prueba todo con Postman / Swagger

**Día 4 — Frontend base**
- `npx create-next-app@latest` + Tailwind + Recharts
- Páginas login/register, guarda JWT en localStorage, protege rutas
- Layout simple y bonito (esto vende en demo)

**Día 5 — Frontend funcional**
- Dashboard con tarjetas (ingresos/gastos/balance) + gráfica donut
- Página movimientos: tabla, filtros por mes/categoría, modal crear/editar, borrar
- Página categorías: CRUD simple

**Día 6 — Pulido y despliegue**
- README completo (ver abajo), screenshots
- Agrega `docker-compose.yml` completo (backend + frontend)
- Despliega: backend en Render/Railway, frontend en Vercel, BD en Neon/Supabase (gratis)
- Prueba el flujo completo en producción

**Día 7 — Cierre**
- Revisa checklist MVP, corrige bugs
- Graba GIF de 30 seg del dashboard para LinkedIn/GitHub
- Publica en LinkedIn: qué hiciste, stack, link demo + GitHub

## 6. README listo para copiar (adapta tus links)

```markdown
# Control de Gastos Personales

App full stack para registrar ingresos y gastos por categoría y visualizar
resúmenes mensuales con gráficas.

## Stack
- Backend: Java 17, Spring Boot, Spring Security, JWT, PostgreSQL
- Frontend: Next.js, Tailwind CSS, Recharts
- Infra: Docker Compose

## Demo
- Frontend: [LINK VERCEL]
- Backend: [LINK RENDER]
- Usuario demo: demo@test.com / 123456

## Cómo correrlo local
```bash
docker compose up --build
# Frontend: http://localhost:3000
# Backend: http://localhost:8080
```

## Funcionalidades
- Auth JWT, CRUD categorías y movimientos, dashboard mensual,
  gráficas por categoría y últimos 6 meses, presupuesto mensual.

## Screenshots
![Dashboard](docs/dashboard.png)
![Movimientos](docs/movimientos.png)
```

## 7. Checklist GitHub (para que te llamen)

- [ ] README con demo, cómo correrlo y screenshots
- [ ] Commits diarios (no todo en 1 día)
- [ ] `.gitignore` correcto (no subas `node_modules`, `.env`)
- [ ] Sin TODOs ni "próximamente"
- [ ] Link a demo funcionando en tu CV y LinkedIn

## 8. Cómo lo vendes en CV (1 línea)

> **Control de Gastos — Full Stack (Spring Boot, PostgreSQL, Next.js, Docker):** app con auth JWT, CRUD de movimientos/categorías y dashboard con gráficas mensuales. Demo: [link] · GitHub: [link]

---

**Regla para terminarlo:** si una feature no está en el MVP, no la haces.
Cuando dudes, corta alcance, no tiempo.
