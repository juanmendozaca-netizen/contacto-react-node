# 📒 Lista de Contactos — Full Stack App

Aplicación web de CRUD completo para gestionar contactos, construida con:
- **Backend**: Node.js + Express (persistencia en JSON)
- **Frontend**: React + Vite + Axios

---

## 📁 Estructura del Proyecto

```
contactos-app/
├── backend/
│   ├── index.js          ← Servidor Express con CRUD completo
│   ├── contactos.json    ← Base de datos (archivo JSON)
│   └── package.json
└── frontend/
    ├── src/
    │   ├── App.jsx        ← Componente principal
    │   ├── App.css        ← Estilos
    │   ├── api.js         ← Servicio Axios
    │   └── components/
    │       ├── ContactCard.jsx
    │       ├── ContactForm.jsx
    │       └── ConfirmDialog.jsx
    ├── index.html
    ├── vite.config.js
    ├── .env.example
    └── package.json
```

---

## 🚀 Instrucciones de Despliegue en AWS EC2

### Requisitos previos en la instancia
```bash
# Instalar Node.js v22
curl -fsSL https://deb.nodesource.com/setup_22.x | sudo -E bash -
sudo apt-get install -y nodejs

# Verificar versiones
node -v   # v22.x.x
npm -v    # 10.x.x
```

### 1 — Clonar o copiar el proyecto
```bash
# Si usas Git:
git clone <tu-repositorio> contactos-app
cd contactos-app

# O copiar con scp desde tu máquina local:
scp -r contactos-app ec2-user@TU_IP:/home/ec2-user/
```

### 2 — Iniciar el Backend
```bash
cd backend
npm install
node index.js
# ✅ Servidor corriendo en http://0.0.0.0:3001
```

> 💡 Para mantenerlo corriendo en background usa PM2:
> ```bash
> npm install -g pm2
> pm2 start index.js --name contactos-api
> pm2 save
> pm2 startup
> ```

### 3 — Configurar y construir el Frontend

```bash
cd ../frontend

# Crear el archivo de entorno con la IP pública de tu EC2
cp .env.example .env.local
nano .env.local
# → Edita: VITE_API_URL=http://TU_IP_PUBLICA_EC2:3001

# Instalar dependencias y construir
npm install
npm run build
# Se genera la carpeta dist/
```

### 4 — Servir el Frontend con un servidor estático

**Opción A — Nginx (recomendado para producción)**
```bash
sudo apt-get install -y nginx

# Copiar el build al directorio de Nginx
sudo cp -r dist/* /var/www/html/

# Reiniciar Nginx
sudo systemctl restart nginx
```

**Opción B — serve (más simple)**
```bash
npm install -g serve
serve -s dist -l 80
```

### 5 — Reglas de Seguridad en AWS (Security Groups)
Asegúrate de que el Security Group de tu instancia permita:

| Puerto | Protocolo | Descripción          |
|--------|-----------|----------------------|
| 22     | TCP       | SSH                  |
| 80     | TCP       | Frontend (HTTP)      |
| 3001   | TCP       | Backend API          |

---

## 🛠️ Endpoints de la API

| Método | Ruta                  | Descripción              |
|--------|-----------------------|--------------------------|
| GET    | /api/contactos        | Obtener todos            |
| GET    | /api/contactos/:id    | Obtener uno por ID       |
| POST   | /api/contactos        | Crear nuevo              |
| PUT    | /api/contactos/:id    | Actualizar existente     |
| DELETE | /api/contactos/:id    | Eliminar                 |
| GET    | /health               | Health check del servidor |

### Ejemplo de cuerpo (POST / PUT)
```json
{
  "nombre": "María García",
  "telefono": "+51 999 888 777",
  "correo": "maria@email.com",
  "notas": "Contacto de trabajo"
}
```

---

## 💻 Desarrollo Local

**Terminal 1 — Backend:**
```bash
cd backend
npm install
npm run dev   # usa nodemon para auto-reload
```

**Terminal 2 — Frontend:**
```bash
cd frontend
npm install
npm run dev   # Vite proxy redirige /api → localhost:3001
```

Abre http://localhost:5173 en tu navegador.

---

## 📝 Variables de Entorno

| Variable        | Descripción                             | Ejemplo                          |
|-----------------|-----------------------------------------|----------------------------------|
| `PORT`          | Puerto del backend (default: 3001)      | `PORT=4000`                      |
| `VITE_API_URL`  | URL del backend desde el frontend       | `http://54.123.45.67:3001`      |
