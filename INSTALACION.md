# 🚀 Instrucciones de Instalación y Ejecución

## ✅ Prerrequisitos

Antes de comenzar, asegúrate de tener instalado:

- **Python 3.8+** - [Descargar](https://www.python.org/downloads/)
- **Node.js 18+** - [Descargar](https://nodejs.org/)
- **npm** (incluido con Node.js)

Para verificar las instalaciones:

```powershell
python --version
node --version
npm --version
```

---

## 📦 Paso 1: Instalar Dependencias del Backend

Abre PowerShell y navega a la carpeta del proyecto:

```powershell
cd "c:\Users\dp_vl\Documents\Ecorfan\1"
```

### Instalar dependencias de Python:

```powershell
cd backend
pip install -r requirements.txt
```

Esto instalará:

- FastAPI
- Uvicorn
- Pydantic
- Python-multipart

---

## 📦 Paso 2: Instalar Dependencias del Frontend

Desde la carpeta raíz del proyecto:

```powershell
cd ..\frontend
npm install
```

Esto instalará:

- React
- Vite
- Tailwind CSS
- Axios
- React Icons

_La instalación puede tardar 1-2 minutos._

---

## ▶️ Paso 3: Ejecutar la Aplicación

### Opción A: Ejecutar Backend y Frontend simultáneamente (Recomendado)

#### Terminal 1 - Backend:

```powershell
cd c:\Users\dp_vl\Documents\Ecorfan\1\backend
python server.py
```

Verás:

```
🚀 Iniciando servidor FastAPI...
📍 Servidor disponible en: http://localhost:8000
📚 Documentación API: http://localhost:8000/docs
```

#### Terminal 2 - Frontend:

```powershell
cd c:\Users\dp_vl\Documents\Ecorfan\1\frontend
npm run dev
```

Verás:

```
VITE v5.0.8  ready in XXX ms

➜  Local:   http://localhost:5173/
➜  Network: use --host to expose
```

### Opción B: Scripts individuales

**Solo Backend:**

```powershell
cd backend
python server.py
```

**Solo Frontend:**

```powershell
cd frontend
npm run dev
```

---

## 🌐 Paso 4: Abrir la Aplicación

Una vez que ambos servidores estén corriendo:

1. Abre tu navegador
2. Ve a: **http://localhost:5173**
3. ¡La aplicación debería cargarse automáticamente!

---

## 🧪 Paso 5: Probar la Aplicación

### Flujo de prueba recomendado:

1. **Selecciona una editorial** (por ejemplo, ECORFAN)
2. **Completa la información de la revista:**

   - Nombre: Journal of Information Technologies
   - Volumen: 12
   - Número: 32
   - Año: 2025
   - Ruta base: /2025/12/32/
   - URL regresar: https://ecorfan.org/journals/
   - Nombre base PDF: JIT

3. **Agrega un artículo:**

   - Título: Information System for degree support
   - Autores: Morales-Piña, Diana, Barrón-Pérez, Sofia
   - Institución: Instituto Tecnológico de Tlalnepantla

4. **Genera el archivo:**

   - Haz clic en "Generar Archivo PHP"
   - Verás la vista previa del código
   - Descarga el archivo

5. **Verifica el archivo:**
   - El archivo se guardará en: `output/ECORFAN/Journal_of_Information_Technologies_V12_N32.php`

---

## 📁 Estructura de Archivos Generados

```
output/
├── ECORFAN/
│   └── Journal_of_Information_Technologies_V12_N32.php
├── RINOE/
├── PIREQA/
└── MAVERIK/
```

Los archivos PHP generados estarán listos para subir a tu servidor web.

---

## 🐛 Solución de Problemas

### Error: "No module named 'fastapi'"

```powershell
cd backend
pip install -r requirements.txt --force-reinstall
```

### Error: "ENOENT: no such file or directory"

```powershell
cd frontend
rm -r node_modules
npm install
```

### Error de CORS en el navegador

- Asegúrate de que el backend esté corriendo en el puerto 8000
- Verifica que el frontend esté en el puerto 5173

### El servidor no inicia

- Verifica que los puertos 8000 y 5173 estén libres
- En Windows, usa `netstat -ano | findstr :8000` para verificar

---

## 📚 Documentación de la API

Con el backend corriendo, visita:

**http://localhost:8000/docs**

Aquí encontrarás:

- Documentación interactiva (Swagger)
- Todos los endpoints disponibles
- Posibilidad de probar la API directamente

---

## 🏗️ Construir para Producción

### Frontend (Opcional):

```powershell
cd frontend
npm run build
```

Esto creará una carpeta `dist/` con los archivos optimizados.

### Backend (Opcional):

El backend puede ejecutarse directamente con:

```powershell
python server.py
```

Para producción, considera usar:

```powershell
uvicorn server:app --host 0.0.0.0 --port 8000
```

---

## ✅ Checklist de Verificación

- [ ] Python 3.8+ instalado
- [ ] Node.js 18+ instalado
- [ ] Dependencias del backend instaladas
- [ ] Dependencias del frontend instaladas
- [ ] Backend corriendo en http://localhost:8000
- [ ] Frontend corriendo en http://localhost:5173
- [ ] Aplicación abre correctamente en el navegador
- [ ] Puedes generar un archivo PHP de prueba
- [ ] El archivo se guarda en la carpeta `output/`

---

## 🎯 Próximos Pasos

Una vez que hayas verificado que todo funciona:

1. Personaliza las plantillas en `backend/templates.py` según tus necesidades
2. Ajusta los estilos en `frontend/src/index.css` si es necesario
3. Sube los archivos PHP generados a tu servidor web
4. ¡Disfruta de la automatización!

---

## 📞 Soporte

Si encuentras algún problema:

1. Verifica esta guía de instalación
2. Revisa los logs en la consola
3. Consulta la sección de "Solución de Problemas"

---

**¡Listo! El sistema está completamente funcional y listo para usar. 🎉**
