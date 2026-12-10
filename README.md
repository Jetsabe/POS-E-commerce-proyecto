# API E-commerce & Punto de Venta (Ropa Deportiva)

API RESTful desarrollada con **NestJS**, **Prisma ORM** y **PostgreSQL** para la gestión integral de una tienda de ropa deportiva. Permite administrar catálogo e inventario por tallas y colores, ventas en tienda física (Punto de Venta con apertura y cierre de caja), pedidos de e-commerce y redes sociales en múltiples estados, trazabilidad de envíos y gestión de garantías.

## Enlace al Proyecto Desplegado

* **API en Producción:** `[Pega aquí tu URL de Render, ej. https://onrender.com]`
* **Documentación Interactiva (Swagger):** `[Pega aquí tu URL de Swagger, ej. https://onrender.com]`

---

## Credenciales de Prueba (Usuarios Seed)

La base de datos cuenta con un script de inicialización (`prisma/seed.ts`) que carga usuarios de prueba para cada rol del sistema, además de catálogo, inventario, ventas POS y pedidos web:

| Rol | Nombre | Correo Electrónico | Contraseña |
| :--- | :--- | :--- | :--- |
| **ADMIN** | Laura Gómez | `admin@deportes.com` | `password123` |
| **CAJERO** | Andrés Morales | `cajero@deportes.com` | `password123` |
| **VENDEDOR** | Sofía Castro | `vendedor@deportes.com` | `password123` |
| **CLIENTE WEB** | Carlos Mendoza | `carlos.cliente@gmail.com` | `password123` |

---

## Cómo Correr el Proyecto Localmente

Sigue estos pasos para ejecutar el entorno de desarrollo en tu máquina:

### 1. Requisitos previos
* **Node.js** (v18 o superior)
* **pnpm** (`npm install -g pnpm`)
* **PostgreSQL** (local o instancia en la nube como Neon)
* **Git**

### 2. Clonar el repositorio e instalar dependencias
```bash
git clone <URL_DE_TU_REPOSITORIO>
cd <NOMBRE_DE_LA_CARPETA>
pnpm install
```

### 3. Configurar variables de entorno
Crea un archivo `.env` en la raíz del proyecto y completa tus credenciales:

```env
DATABASE_URL="postgresql://usuario:password@host:5432/nombre_db?sslmode=require"
JWT_SECRET="tu_clave_secreta_jwt"
PORT=3000
```

### 4. Generar cliente de Prisma, aplicar migraciones y sembrar datos
Ejecuta los siguientes comandos en orden para sincronizar la base de datos y cargar los datos de prueba:

```bash
# Generar el cliente de Prisma
pnpm prisma generate

# Aplicar las migraciones
pnpm prisma migrate deploy

# Sembrar usuarios, catálogo, inventario, ventas POS y pedidos web
pnpm prisma db seed
```

### 5. Iniciar el servidor
```bash
# Modo desarrollo
pnpm start:dev
```

Una vez iniciado, el servidor estará disponible en `http://localhost:3000` y podrás probar los endpoints desde Swagger en `http://localhost:3000/api`.
