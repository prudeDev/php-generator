# 📋 Sistema Generador de Archivos PHP para Revistas Académicas

Sistema web automatizado para generar archivos PHP para publicar artículos de revistas académicas en diferentes editoriales (ECORFAN, RINOE, PIREQA, MAVERIK).

## 🚀 Características

- ✅ Interfaz web intuitiva paso a paso
- ✅ Soporte para 4 editoriales diferentes
- ✅ Generación automática de código PHP
- ✅ Validación de datos en tiempo real
- ✅ Descarga instantánea de archivos
- ✅ Almacenamiento organizado por editorial
- ✅ Vista previa del código generado

## 🛠️ Tecnologías

### Backend

- Python 3.8+
- FastAPI (Framework web)
- Uvicorn (Servidor ASGI)

### Frontend

- React 18
- Vite (Build tool)
- Tailwind CSS (Estilos)
- Axios (HTTP client)

## 📦 Instalación

### Prerrequisitos

- Python 3.8 o superior
- Node.js 18 o superior
- npm o yarn

### Backend

```bash
cd backend
pip install -r requirements.txt
```

### Frontend

```bash
cd frontend
npm install
```

## ▶️ Ejecución

### Iniciar Backend

```bash
cd backend
python server.py
```

El servidor estará disponible en: `http://localhost:8000`

### Iniciar Frontend

```bash
cd frontend
npm run dev
```

La aplicación estará disponible en: `http://localhost:5173`

## 📖 Uso

1. **Seleccionar Editorial**: Elige entre ECORFAN, RINOE, PIREQA o MAVERIK
2. **Información de Revista**: Completa los datos de la revista (nombre, volumen, número, etc.)
3. **Agregar Artículos**: Añade los artículos con sus autores e instituciones
4. **Generar**: El sistema generará el archivo PHP automáticamente
5. **Descargar**: Descarga el archivo generado listo para usar

## 📁 Estructura del Proyecto

```
proyecto/
├── backend/               # API Python
│   ├── server.py         # Servidor FastAPI
│   ├── generador.py      # Lógica de generación
│   ├── templates.py      # Plantillas por editorial
│   └── requirements.txt  # Dependencias Python
├── frontend/             # Aplicación React
│   ├── src/
│   │   ├── components/  # Componentes React
│   │   ├── services/    # Servicios API
│   │   └── App.jsx      # App principal
│   ├── package.json
│   └── vite.config.js
└── output/              # Archivos PHP generados
    ├── ECORFAN/
    ├── RINOE/
    ├── PIREQA/
    └── MAVERIK/
```

## 🔒 Seguridad

- Validación de datos en frontend y backend
- Sanitización de nombres de archivo
- Escape de caracteres especiales
- CORS configurado correctamente
- Límites de tamaño de requests

## 🎨 Diseño

Interfaz moderna con:

- Diseño responsive (móvil, tablet, desktop)
- Animaciones suaves
- Efectos glassmorphism
- Gradientes personalizados por editorial
- Feedback visual en tiempo real

## 📝 Ejemplo

**Entrada:**

- Editorial: ECORFAN
- Revista: Journal of Information Technologies
- Volumen: 12, Número: 32
- Artículo: "Information System for degree support"
- Autores: Morales-Piña Diana, Barrón-Pérez Sofia

**Salida:**

- Archivo: `Journal_of_Information_Technologies_V12_N32.php`
- Ubicación: `output/ECORFAN/`
- Listo para publicar

## 🐛 Solución de Problemas

### El backend no inicia

```bash
# Verificar versión de Python
python --version

# Reinstalar dependencias
pip install -r requirements.txt --force-reinstall
```

### El frontend no inicia

```bash
# Limpiar caché
npm cache clean --force

# Reinstalar dependencias
rm -rf node_modules package-lock.json
npm install
```

### CORS errors

Verificar que el backend esté corriendo en el puerto 8000 y el frontend en el 5173.

## 🚧 Roadmap

### Próximas Características

- [ ] Importar datos desde CSV/Excel
- [ ] Editor en línea del código PHP
- [ ] Historial de archivos generados
- [ ] Plantillas personalizables
- [ ] Sistema de usuarios
- [ ] Dashboard de estadísticas
- [ ] Exportar en múltiples formatos

## 👥 Contribuir

Este es un proyecto interno. Para reportar problemas o sugerencias, contacta al equipo de desarrollo.

## 📄 Licencia

Uso interno exclusivo para las editoriales ECORFAN, RINOE, PIREQA y MAVERIK.

---

**Desarrollado con ❤️ para facilitar la publicación de revistas académicas**
