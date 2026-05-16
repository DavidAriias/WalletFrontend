# Wallet App – Frontend (Gestión segura de métodos de pago)

Aplicación web tipo **wallet** desarrollada en Angular para la gestión segura de usuarios y métodos de pago.

El proyecto permite registro, autenticación y administración de métodos de pago consumiendo una API REST construida en FastAPI.

---

# Funcionalidades implementadas

## Autenticación

- Registro de usuario
- Inicio de sesión con JWT
- Cierre de sesión
- Persistencia de sesión en `sessionStorage`

---

## Usuario

- Consulta de perfil del usuario autenticado
- Visualización de información básica (id, email, estado)

---

## Métodos de pago

- Listado de métodos de pago del usuario
- Creación de métodos de pago
- Consulta de detalle de un método
- Eliminación lógica (desactivación)
- Visualización de estado (activo / inactivo)
- Enmascaramiento de identificadores sensibles

---

## UX / UI

- Estados de loading
- Manejo básico de errores
- Navegación entre módulos
- UI responsiva con TailwindCSS
- Navegación basada en Angular Router

---

## Seguridad (frontend)

- Almacenamiento de JWT en `sessionStorage`
- Interceptor HTTP para inyección automática del token
- Protección de rutas mediante guards
- Limpieza de sesión en logout

---

# Arquitectura del proyecto

El frontend sigue una **arquitectura por features (feature-based architecture)** con separación clara de responsabilidades.

```bash
src/
│
├── app/
│   ├── config/
│   │   ├── constants/        # rutas, storage keys, api routes
│   │   ├── environment/
│   │
│   ├── core/
│   │   ├── guards/           # auth guard
│   │   ├── interceptors/     # jwt interceptor
│   │
│   ├── shared/
│   │   ├── interfaces/       # modelos compartidos
│   │   ├── services/         # auth, user, helpers
│   │   ├── helpers/          # session storage wrapper
│   │
│   ├── features/
│   │   ├── auth/
│   │   │   ├── login/
│   │   │   ├── register/
│   │   │   ├── services/
│   │   │
│   │   ├── user/
│   │   │   ├── profile/
│   │   │   ├── services/
│   │   │
│   │   ├── payment-methods/
│   │   │   ├── list/
│   │   │   ├── detail/
│   │   │   ├── create/
│   │   │   ├── services/
│   │
│   ├── app.routes.ts
│   ├── app.component.ts
│
├── assets/
├── styles.css


# Cómo levantar el proyecto

## 1. Clonar repositorio

```bash
git clone <url-del-repositorio>
cd wallet-frontend
```

---

## 2. Levantar contenedores

```bash
docker compose up --build
```

Copyright (c) 2026 David Arias

All rights reserved.

No permission is granted to use, copy, modify or distribute
this software without explicit written consent from the author.