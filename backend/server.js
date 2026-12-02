/**
 * Servidor Express para el sistema generador de archivos PHP.
 * Proporciona endpoints para generar archivos y listar editoriales.
 */

import express from 'express';
import cors from 'cors';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import { mkdir, writeFile } from 'fs/promises';
import { existsSync } from 'fs';

import { generarPhp } from './generador.js';
import { listarEditoriales } from './templates.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Crear aplicación Express
const app = express();
const PORT = 8001;

// Middlewares
app.use(cors({
  // Vite puede arrancar en un puerto distinto al 5173 si ese esta ocupado,
  // asi que se acepta cualquier puerto de localhost/127.0.0.1 en desarrollo.
  origin: (origin, callback) => {
    if (!origin || /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin)) {
      callback(null, true);
    } else {
      callback(new Error(`Origen no permitido por CORS: ${origin}`));
    }
  },
  credentials: true
}));
app.use(express.json({ limit: '10mb' }));

// Crear directorio output si no existe
const OUTPUT_DIR = join(__dirname, '..', 'output');
if (!existsSync(OUTPUT_DIR)) {
  await mkdir(OUTPUT_DIR, { recursive: true });
}

// Crear subdirectorios para cada editorial
for (const editorial of listarEditoriales()) {
  const editorialDir = join(OUTPUT_DIR, editorial);
  if (!existsSync(editorialDir)) {
    await mkdir(editorialDir, { recursive: true });
  }
}

// Rutas

/**
 * Endpoint raíz con información de la API
 */
app.get('/', (req, res) => {
  res.json({
    mensaje: 'API Generador de Archivos PHP para Revistas Académicas',
    version: '1.0.0',
    endpoints: {
      health: '/health',
      editoriales: '/api/editoriales',
      generar: '/api/generate (POST)'
    }
  });
});

/**
 * Health check del servidor
 */
app.get('/health', (req, res) => {
  res.json({
    status: 'healthy',
    service: 'php-generator-api',
    version: '1.0.0'
  });
});

/**
 * Obtiene la lista de editoriales disponibles
 */
app.get('/api/editoriales', (req, res) => {
  try {
    const editoriales = listarEditoriales();
    res.json({
      success: true,
      editoriales,
      total: editoriales.length
    });
  } catch (error) {
    console.error('Error al obtener editoriales:', error);
    res.status(500).json({
      success: false,
      mensaje: 'Error al obtener editoriales',
      error: error.message
    });
  }
});

/**
 * Genera un archivo PHP con la información proporcionada
 */
app.post('/api/generate', async (req, res) => {
  try {
    const datos = req.body;
    
    // Validar editorial
    if (!datos.editorial) {
      return res.status(400).json({
        success: false,
        mensaje: 'Falta el campo editorial'
      });
    }
    
    // Generar código PHP
    const { codigo, nombreArchivo, archivos = [{ nombreArchivo, codigo }] } = generarPhp(datos);

    // Guardar archivo(s) en la carpeta correspondiente
    for (const archivo of archivos) {
      await writeFile(join(OUTPUT_DIR, datos.editorial, archivo.nombreArchivo), archivo.codigo, 'utf-8');
    }
    const rutaArchivo = join(OUTPUT_DIR, datos.editorial, nombreArchivo);
    
    // Determinar total de artículos
    let totalArticulos = 0;
    if (datos.tipoPublicacion === 'HANDBOOKS' && datos.handbook) {
      totalArticulos = datos.handbook.articulos?.length || 0;
    } else if (datos.tipoPublicacion === 'BOOKLET' && datos.booklet) {
      totalArticulos = datos.booklet.areas?.reduce((sum, area) => 
        sum + (area.articulos?.length || 0), 0) || 0;
    } else if (datos.tipoPublicacion === 'ACTAS' && datos.actas) {
      totalArticulos = datos.actas.articulos?.length || 0;
    } else if (datos.articulos) {
      totalArticulos = datos.articulos.length;
    }
    
    res.json({
      success: true,
      mensaje: 'Archivo PHP generado exitosamente',
      filename: nombreArchivo,
      filepath: rutaArchivo,
      editorial: datos.editorial,
      total_articulos: totalArticulos,
      content: codigo,
      archivos: archivos.map(a => ({ filename: a.nombreArchivo, content: a.codigo }))
    });
    
  } catch (error) {
    console.error('Error al generar archivo:', error);
    res.status(500).json({
      success: false,
      mensaje: 'Error al generar archivo',
      error: error.message
    });
  }
});

/**
 * Descarga un archivo PHP generado previamente
 */
app.get('/api/download/:editorial/:filename', (req, res) => {
  try {
    const { editorial, filename } = req.params;
    
    // Validar editorial
    const editorialUpper = editorial.toUpperCase();
    if (!listarEditoriales().includes(editorialUpper)) {
      return res.status(400).json({
        success: false,
        mensaje: 'Editorial inválida'
      });
    }
    
    // Construir ruta del archivo
    const rutaArchivo = join(OUTPUT_DIR, editorialUpper, filename);
    
    // Verificar que el archivo existe
    if (!existsSync(rutaArchivo)) {
      return res.status(404).json({
        success: false,
        mensaje: 'Archivo no encontrado'
      });
    }
    
    res.download(rutaArchivo, filename);
    
  } catch (error) {
    console.error('Error al descargar archivo:', error);
    res.status(500).json({
      success: false,
      mensaje: 'Error al descargar archivo',
      error: error.message
    });
  }
});

// Manejo de errores global
app.use((err, req, res, next) => {
  console.error('Error no manejado:', err);
  res.status(500).json({
    success: false,
    mensaje: 'Error interno del servidor',
    error: err.message
  });
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log('\n===========================================');
  console.log('🚀 Servidor Express iniciado exitosamente');
  console.log('===========================================');
  console.log(`📍 Servidor disponible en: http://localhost:${PORT}`);
  console.log(`📍 Health check: http://localhost:${PORT}/health`);
  console.log(`📍 API Editoriales: http://localhost:${PORT}/api/editoriales`);
  console.log('\n💡 Presiona CTRL+C para detener el servidor\n');
});
