# avintBE Alinventa Backend - Setup

## Prerrequisitos
- Node.js 20+
- PostgreSQL 16
- npm

## Instalación
**Mac:**
brew install postgresql@16
brew services start postgresql@16

**Linux:**
sudo apt update
sudo apt install postgresql postgresql-contrib
sudo systemctl start postgresql

### 2. Crear base de datos
```bash
# Conectar a PostgreSQL
psql -U postgres

### 3. Configurar proyecto
 
```bash
# Clonar/crear carpeta
git clone https://github.com/phanzr/avintBE.git
mkdir avintBE
cd avintBE

# Luego instalar dependencias:
npm install

### 4. Configurar .env
adjuntar archivo .env en raiz

### 5. Ejecutar migraciones
 
```bash
# Generar cliente de Prisma
npm run prisma:generate

# Cargar datos iniciales
npm run db:seed


### 6. Ejecutar aplicación

```bash
# Modo desarrollo (auto-reload)
npm run start:dev
# En http://localhost:3000

## Estructura de Archivos
## Endpoints Disponibles
 
### Items (Inventario)
```bash
# Crear item
# Listar items
# Buscar items
# Items por expirar (próximos 7 días)
# Items con stock bajo
# Ver item específico
# Actualizar item
# Eliminar item

## Comandos Frecuentes
 
```bash
# Desarrollo
npm run start:dev
 
# Ver base de datos visualmente
npm run prisma:studio
# En http://localhost:5555

# Crear nueva migración después de cambiar schema.prisma
npm run prisma:migrate
 
# Regenerar tipos de TypeScript
npm run prisma:generate