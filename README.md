# 📋 Sistema Generador de Archivos PHP para Revistas Académicas

Sistema web automatizado para generar archivos PHP para publicar artículos de revistas académicas en diferentes editoriales (ECORFAN, RINOE, PIREQA, MARVID).

## 🚀 Inicio Rápido

### Instalación (primera vez)
```bash
npm run install:all
```

### Ejecutar el proyecto
```bash
npm start
```

Esto iniciará:
- **Backend:** http://localhost:8001
- **Frontend:** http://localhost:5173

### Detener el proyecto
Presiona `CTRL + C`

---

## 🎯 Características

- ✅ Interfaz web intuitiva paso a paso
- ✅ Soporte para 4 editoriales diferentes (ECORFAN, RINOE, PIREQA, MARVID)
- ✅ Múltiples tipos de publicación (Journals, Handbooks, Booklets)
- ✅ Generación automática de código PHP
- ✅ Validación de datos en tiempo real
- ✅ Descarga instantánea de archivos
- ✅ Almacenamiento organizado por editorial
- ✅ Vista previa del código generado
- ✅ Un solo comando para ejecutar todo

---

## 🛠️ Tecnologías

### Backend
- Node.js 18+
- Express.js
- ES Modules

### Frontend
- React 18
- Vite
- Tailwind CSS
- Axios

---

## 📦 Instalación Detallada

### Prerrequisitos

Necesitas tener instalado:
- **Node.js 18+** - [Descargar](https://nodejs.org/)
- **npm** (viene incluido con Node.js)

Verifica las instalaciones:
```bash
node --version
npm --version
```

### Opción A: Instalación Automática (Recomendado)

```bash
npm run install:all
```

Este comando instala automáticamente todas las dependencias del backend y frontend.

### Opción B: Instalación Manual

1. **Instalar dependencias del proyecto raíz:**
   ```bash
   npm install
   ```

2. **Instalar dependencias del backend:**
   ```bash
   cd backend
   npm install
   cd ..
   ```

3. **Instalar dependencias del frontend:**
   ```bash
   cd frontend
   npm install
   cd ..
   ```

---

## ▶️ Cómo Ejecutar

### Un Solo Comando (Recomendado)

```bash
npm start
```

Esto iniciará automáticamente backend y frontend en una sola terminal.

### Por Separado (Opcional)

**Terminal 1 - Backend:**
```bash
cd backend
npm start
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```

### Acceder a la Aplicación

Una vez iniciado, abre tu navegador en:
👉 **http://localhost:5173**

---

## 📖 Cómo Usar la Aplicación

### 1. Seleccionar Editorial
Elige entre las editoriales disponibles:
- **ECORFAN** - Para revistas ECORFAN
- **RINOE** - Para publicaciones RINOE
- **PIREQA** - Para revistas PIREQA
- **MARVID** - Para booklets MARVID

### 2. Seleccionar Tipo de Publicación

Dependiendo de la editorial:
- **Journal General** - Revistas generales
- **Journal Afiliaciones** - Revistas por país/afiliación
- **Handbooks** - Manuales académicos
- **Booklets** - Folletos por áreas
- **Solo Artículos** - Código HTML de artículos

### 3. Completar Información

**Para Journals:**
- Nombre de la revista
- Volumen y número
- Año y fecha de publicación
- Ruta base de archivos PDF
- URL de regreso
- Nombre base para archivos PDF

**Para Handbooks:**
- Título del handbook
- Número de tomo
- Nombre base de archivos
- Lista de artículos

**Para Booklets:**
- Título del booklet
- Áreas temáticas
- Artículos por área

### 4. Agregar Artículos

Para cada artículo ingresa:
- Título del artículo
- Autores (separados por comas)
- Instituciones (una por línea)

### 5. Generar y Descargar

1. Haz clic en **"Generar Archivo PHP"**
2. Revisa la vista previa del código
3. Descarga el archivo generado

### 6. Archivos Generados

Los archivos se guardan en:
```
output/
├── ECORFAN/
├── RINOE/
├── PIREQA/
└── MARVID/
```

---

## 📁 Estructura del Proyecto

```
php-generator/
├── backend/                   # Backend Node.js + Express
│   ├── server.js             # Servidor Express
│   ├── generador.js          # Lógica de generación
│   ├── templates.js          # Configuración editoriales
│   ├── templates/            # Templates específicos
│   │   ├── ecorfan-handbook.js
│   │   ├── ecorfan-journal-general.js
│   │   ├── ecorfan-journal-afiliaciones.js
│   │   ├── ecorfan-solo-articulos.js
│   │   ├── rinoe.js
│   │   ├── rinoe-booklet.js
│   │   ├── rinoe-solo-articulos.js
│   │   └── marvid-booklet.js
│   └── package.json
│
├── frontend/                  # Aplicación React
│   ├── src/
│   │   ├── components/       # Componentes React
│   │   │   ├── FormArticulos.jsx
│   │   │   ├── FormBooklet.jsx
│   │   │   ├── FormHandbook.jsx
│   │   │   ├── FormRevista.jsx
│   │   │   ├── FormSoloArticulos.jsx
│   │   │   ├── SelectEditorial.jsx
│   │   │   ├── SelectTipoPublicacion.jsx
│   │   │   └── VistaPrevia.jsx
│   │   ├── services/         # Servicios API
│   │   │   └── api.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── package.json
│   └── vite.config.js
│
├── output/                    # Archivos PHP generados
│   ├── ECORFAN/
│   ├── RINOE/
│   ├── PIREQA/
│   └── MARVID/
│
├── package.json              # Scripts raíz
└── README.md                 # Esta documentación
```

---

## 🔌 API Endpoints

| Endpoint | Método | Descripción |
|----------|--------|-------------|
| `/` | GET | Información de la API |
| `/health` | GET | Estado del servidor |
| `/api/editoriales` | GET | Lista de editoriales |
| `/api/generate` | POST | Generar archivo PHP |
| `/api/download/:editorial/:filename` | GET | Descargar archivo |

---

## 🎨 Tipos de Publicación Soportados

### ECORFAN
- ✅ Journal General
- ✅ Journal Afiliaciones (por país)
- ✅ Handbooks
- ✅ Solo Artículos (código HTML)

### RINOE
- ✅ Journal
- ✅ Booklet
- ✅ Solo Artículos (código HTML)

### MARVID
- ✅ Booklet

### PIREQA
- ✅ Journal (próximamente)

---

## 🔧 Comandos Disponibles

| Comando | Descripción |
|---------|-------------|
| `npm start` | Inicia backend y frontend |
| `npm run dev` | Igual que `npm start` |
| `npm run dev:backend` | Solo backend |
| `npm run dev:frontend` | Solo frontend |
| `npm run install:all` | Instala todas las dependencias |
| `npm run build:frontend` | Build de producción |

---

## 📝 Ejemplo de Uso

### Generar un Journal de ECORFAN

1. Selecciona **ECORFAN** como editorial
2. Selecciona **Journal General**
3. Completa:
   - Nombre: "Journal of Information Technologies"
   - Volumen: 12
   - Número: 32
   - Año: 2026
   - Ruta base: `/journals/JIT/2026/`
   - URL regresar: `https://ecorfan.org/journals/`
   - Nombre base PDF: `JIT`
4. Agrega artículos:
   - Título: "Information System for degree support"
   - Autores: "Morales-Piña Diana, Barrón-Pérez Sofia"
   - Institución: "Instituto Tecnológico de Tlalnepantla"
5. Click en **Generar Archivo PHP**
6. Descarga: `Journal_of_Information_Technologies_V12_N32.php`

---

## 🐛 Solución de Problemas

### El backend no inicia

```bash
# Verifica Node.js
node --version

# Reinstala dependencias
cd backend
rm -rf node_modules
npm install
```

### El frontend no inicia

```bash
# Reinstala dependencias
cd frontend
rm -rf node_modules
npm install
```

### Puerto ocupado

Si el puerto 8001 está en uso:
```bash
# Windows
netstat -ano | findstr :8001
taskkill /PID <PID> /F
```

### Error de CORS

Verifica que:
- Backend corra en `http://localhost:8001`
- Frontend corra en `http://localhost:5173`

---

## ⚡ Características Técnicas

### Hot Reload
- **Backend**: Reinicio automático con Nodemon
- **Frontend**: Recarga automática con Vite HMR

### Validación
- Validación en frontend (React)
- Validación en backend (Express)
- Sanitización de nombres de archivo
- Escape de caracteres HTML

### Seguridad
- CORS configurado
- Límites de tamaño de request
- Validación de tipos de datos
- Prevención de XSS

---

## 🎯 Ventajas del Sistema

✅ **Un solo lenguaje** - JavaScript en todo el stack  
✅ **Un solo comando** - `npm start` para iniciar  
✅ **Sin Python** - Solo Node.js requerido  
✅ **Hot Reload** - Cambios instantáneos  
✅ **Modular** - Fácil de extender  
✅ **Tipado** - ES Modules modernos  

---

## 📄 Licencia

MIT

---

## 👥 Contribuir

1. Fork el proyecto
2. Crea una rama (`git checkout -b feature/nueva-caracteristica`)
3. Commit cambios (`git commit -m 'Agregar característica'`)
4. Push a la rama (`git push origin feature/nueva-caracteristica`)
5. Abre un Pull Request

---

## 📞 Soporte

Si encuentras algún problema:
1. Revisa la sección de **Solución de Problemas**
2. Verifica que los puertos estén libres
3. Revisa la consola para errores detallados

---

**¡Listo para generar archivos PHP!** 🚀
