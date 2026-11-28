# Control de Gastos Personales

Aplicación web full stack para registrar ingresos y gastos, organizarlos por categoría y revisar un resumen mensual con gráficas y presupuesto.

> Proyecto de portafolio desarrollado como MVP. Configuración preparada para ejecución local; antes de usarlo en producción deben cambiarse las credenciales de desarrollo y el secreto JWT.

## Funcionalidades

- Registro e inicio de sesión con autenticación JWT.
- Categorías personales de tipo `GASTO` o `INGRESO` (se crean categorías iniciales al registrar una cuenta).
- Registro, consulta y eliminación de movimientos desde la interfaz.
- API para crear, consultar, actualizar y eliminar movimientos y categorías.
- Filtro de movimientos por mes y categoría.
- Dashboard mensual con ingresos, gastos, balance, gastos por categoría y gastos de los últimos seis meses.
- Configuración de presupuesto mensual y visualización del porcentaje utilizado.

## Tecnologías

- **Backend:** Java 21, Spring Boot 3, Spring Security, JWT, Spring Data JPA y PostgreSQL.
- **Frontend:** Next.js, React, TypeScript, Axios y Recharts.
- **Base de datos:** PostgreSQL 16.
- **Infraestructura local:** Docker Compose.

## Requisitos

- JDK 21
- Maven 3.9 o superior
- Docker Desktop con Docker Compose
- Node.js 20 o superior y npm
- Git

## Ejecutar en local

Abre tres terminales desde la raíz del repositorio.

### 1. Iniciar PostgreSQL

```bash
docker compose up -d
```

La configuración local usa la base `control_gastos`, usuario `postgres` y contraseña `postgres` en el puerto `5432`.

### 2. Iniciar el backend

```bash
cd backend
mvn spring-boot:run
```

La API queda disponible en `http://localhost:8080`. Hibernate crea o actualiza las tablas automáticamente durante el desarrollo.

### 3. Iniciar el frontend

```bash
cd frontend
npm install
npm run dev
```

Abre `http://localhost:3000`. Desde la pantalla inicial puedes registrarte o iniciar sesión.

## API principal

Salvo registro e inicio de sesión, los endpoints requieren el encabezado:

```text
Authorization: Bearer <token>
```

| Método | Endpoint | Descripción |
|---|---|---|
| `POST` | `/api/auth/register` | Crear cuenta y recibir token |
| `POST` | `/api/auth/login` | Iniciar sesión y recibir token |
| `GET` | `/api/categorias` | Listar categorías del usuario |
| `POST` | `/api/categorias` | Crear categoría |
| `PUT` | `/api/categorias/{id}` | Actualizar categoría |
| `DELETE` | `/api/categorias/{id}` | Eliminar categoría |
| `GET` | `/api/movimientos?mes=2026-11&categoriaId=1` | Listar y filtrar movimientos |
| `POST` | `/api/movimientos` | Crear movimiento |
| `PUT` | `/api/movimientos/{id}` | Actualizar movimiento |
| `DELETE` | `/api/movimientos/{id}` | Eliminar movimiento |
| `GET` | `/api/dashboard/resumen?mes=2026-11` | Consultar resumen mensual |
| `GET` | `/api/usuarios/presupuesto` | Consultar presupuesto mensual |
| `PUT` | `/api/usuarios/presupuesto` | Guardar presupuesto mensual |

Ejemplo para registrar un movimiento:

```json
{
  "descripcion": "Despensa",
  "monto": 350.50,
  "fecha": "2026-11-28",
  "tipo": "GASTO",
  "categoriaId": 1
}
```

Los valores válidos para `tipo` son `GASTO` e `INGRESO`.

## Estructura del repositorio

```text
backend/             API REST y lógica de negocio Spring Boot
frontend/            Interfaz Next.js
docker-compose.yml   PostgreSQL para desarrollo local
```

## Notas de seguridad

Las credenciales de PostgreSQL y el secreto JWT incluidos en la configuración son exclusivamente para desarrollo local. No publiques datos personales ni uses estos valores en un despliegue. Antes de producción, configura secretos seguros, HTTPS, CORS para el dominio correspondiente y una estrategia de migraciones de base de datos.
