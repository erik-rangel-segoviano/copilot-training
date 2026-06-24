# FastAPI JWT Demo

Aplicacion Web API en FastAPI con autenticacion JWT, creada con Poetry, que incluye:

- Endpoint para generar token usando usuario y password (`admin` / `admin123`)
- Expiracion del access token en 300 segundos
- Endpoint para refrescar token
- Hash de contrasena con `passlib[bcrypt]`
- `bcrypt` fijado a `>=3.2,<4.0` por compatibilidad con `passlib 1.7.x`
- Contenedorizacion con Docker y Docker Compose

## Requisitos

- Python 3.11+
- Poetry 1.8+
- Docker (opcional, para despliegue con contenedores)

## Estructura

- `app/main.py`: logica de autenticacion y endpoints
- `pyproject.toml`: gestion de dependencias con Poetry
- `Dockerfile`: imagen de la API
- `docker-compose.yml`: despliegue local

## Instalacion y ejecucion local (Poetry)

1. Instalar dependencias:

```bash
poetry install
```

2. Levantar la API:

```bash
poetry run uvicorn app.main:app --host 0.0.0.0 --port 8000 --reload
```

3. Probar salud del servicio:

```bash
curl http://localhost:8000/health
```

## Endpoints

### 1) Obtener tokens

- Metodo: `POST`
- URL: `http://localhost:8000/auth/token`
- Body JSON:

```json
{
  "username": "admin",
  "password": "admin123"
}
```

Respuesta esperada (ejemplo):

```json
{
  "access_token": "<jwt>",
  "token_type": "bearer",
  "expires_in": 300,
  "refresh_token": "<jwt>"
}
```

### 2) Refrescar access token

- Metodo: `POST`
- URL: `http://localhost:8000/auth/refresh`
- Body JSON:

```json
{
  "refresh_token": "<jwt_refresh>"
}
```

Respuesta esperada (ejemplo):

```json
{
  "access_token": "<nuevo_jwt>",
  "token_type": "bearer",
  "expires_in": 300
}
```

## Uso con Docker

Desde la carpeta `backend`:

```bash
docker compose up --build
```

La API quedara disponible en:

- `http://localhost:8000`
- Documentacion Swagger: `http://localhost:8000/docs`

## Notas

- Este proyecto es una aplicacion (no un paquete distribuible), por eso `package-mode = false` en `pyproject.toml`.
- Para un entorno real, mover `SECRET_KEY` y credenciales a variables de entorno o gestor de secretos.
