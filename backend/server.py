"""
Servidor FastAPI para el sistema generador de archivos PHP.
Proporciona endpoints para generar archivos y listar editoriales.
"""

"""
Vamos a correjir el footer y header de los booklets de Marvid y de Rinoe que no sean los mismos
"""

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse, FileResponse
from pydantic import BaseModel, Field, validator
from typing import List, Optional
import os
import uvicorn
from pathlib import Path

from generador import generar_php
from templates import listar_editoriales


# Modelos de datos
class Revista(BaseModel):
    """Modelo de datos para la información de la revista."""
    nombre: str = Field(..., min_length=1, max_length=200, description="Nombre de la revista")
    volumen: str = Field(..., description="Volumen de la revista")
    numero: str = Field(..., description="Número de la revista")
    año: int = Field(..., ge=1900, le=2100, description="Año de publicación")
    fecha: Optional[str] = Field("January-December", max_length=100, description="Período de publicación")
    ruta_base: str = Field(..., description="Ruta base para los PDFs")
    url_regresar: str = Field(..., description="URL del botón regresar")
    nombre_base_pdf: str = Field(..., min_length=1, max_length=200, description="Nombre base para los archivos PDF")
    incluirCrossmarkPlumX: bool = Field(True, description="Incluir enlaces de Crossmark/PlumX en todos los artículos")
    
    @validator('nombre', 'nombre_base_pdf')
    def validar_no_vacio(cls, v):
        if not v or not v.strip():
            raise ValueError('El campo no puede estar vacío')
        return v.strip()


class Articulo(BaseModel):
    """Modelo de datos para un artículo."""
    titulo: str = Field(..., min_length=1, max_length=500, description="Título del artículo")
    autores: str = Field(..., min_length=1, max_length=500, description="Autores del artículo")
    instituciones: List[str] = Field(..., min_items=1, description="Lista de instituciones")
    
    @validator('titulo', 'autores')
    def validar_no_vacio(cls, v):
        if not v or not v.strip():
            raise ValueError('El campo no puede estar vacío')
        return v.strip()
    
    @validator('instituciones')
    def validar_instituciones(cls, v):
        if not v or len(v) == 0:
            raise ValueError('Debe haber al menos una institución')
        return [inst.strip() for inst in v if inst.strip()]


class ArticuloHandbook(BaseModel):
    """Modelo de datos para un artículo de handbook."""
    titulo: str = Field(..., min_length=1, max_length=500, description="Título del artículo")
    autores: str = Field(..., min_length=1, max_length=500, description="Autores del artículo")
    
    @validator('titulo', 'autores')
    def validar_no_vacio(cls, v):
        if not v or not v.strip():
            raise ValueError('El campo no puede estar vacío')
        return v.strip()


class Handbook(BaseModel):
    """Modelo de datos para un handbook."""
    titulo_handbook: str = Field(..., min_length=1, max_length=500, description="Título del handbook")
    numero_tomo: int = Field(..., ge=1, description="Número de tomo")
    nombre_base_archivos: str = Field(..., min_length=1, max_length=200, description="Nombre base para archivos")
    articulos: List[ArticuloHandbook] = Field(..., min_items=1, description="Lista de artículos del handbook")
    incluirCrossmarkPlumX: bool = Field(False, description="Incluir enlaces de Crossmark/PlumX en todos los artículos")
    
    @validator('titulo_handbook', 'nombre_base_archivos')
    def validar_no_vacio(cls, v):
        if not v or not v.strip():
            raise ValueError('El campo no puede estar vacío')
        return v.strip()


class ArticuloBooklet(BaseModel):
    """Modelo de datos para un artículo de booklet."""
    titulo: str = Field(..., min_length=1, max_length=1000, description="Título del artículo")
    autores: str = Field(..., min_length=1, max_length=1000, description="Autores del artículo")
    numero_archivo: str = Field(..., min_length=1, max_length=10, description="Número del archivo (ej: 001)")
    
    @validator('titulo', 'autores', 'numero_archivo')
    def validar_no_vacio(cls, v):
        if not v or not v.strip():
            raise ValueError('El campo no puede estar vacío')
        return v.strip()


class AreaBooklet(BaseModel):
    """Modelo de datos para un área de booklet."""
    nombre: str = Field(..., min_length=1, max_length=500, description="Nombre del área")
    carpeta: str = Field(..., min_length=1, max_length=200, description="Nombre de la carpeta del área")
    articulos: List[ArticuloBooklet] = Field(..., min_items=1, description="Lista de artículos del área")
    
    @validator('nombre', 'carpeta')
    def validar_no_vacio(cls, v):
        if not v or not v.strip():
            raise ValueError('El campo no puede estar vacío')
        return v.strip()


class Booklet(BaseModel):
    """Modelo de datos para un booklet."""
    titulo_booklet: str = Field(..., min_length=1, max_length=500, description="Título del booklet")
    ruta_base: str = Field(..., description="Ruta base para los archivos")
    url_regresar: str = Field(..., description="URL del botón regresar")
    areas: List[AreaBooklet] = Field(..., min_items=1, description="Lista de áreas del booklet")
    
    @validator('titulo_booklet')
    def validar_no_vacio(cls, v):
        if not v or not v.strip():
            raise ValueError('El campo no puede estar vacío')
        return v.strip()


class SoloArticulos(BaseModel):
    """Modelo de datos para generar solo código de artículos."""
    nombre_base_pdf: str = Field(..., min_length=1, max_length=200, description="Nombre base para los PDFs")
    ruta_base: str = Field(..., description="Ruta base para los archivos PDF")
    numero_inicial: int = Field(1, ge=1, description="Número inicial para la numeración de archivos")
    incluirCrossmarkPlumX: bool = Field(True, description="Incluir enlaces de Crossmark, PlumX y redes sociales")
    
    @validator('nombre_base_pdf')
    def validar_no_vacio(cls, v):
        if not v or not v.strip():
            raise ValueError('El campo no puede estar vacío')
        return v.strip()


class GenerarRequest(BaseModel):
    """Modelo de datos para la petición de generación."""
    editorial: str = Field(..., description="Nombre de la editorial")
    tipoPublicacion: Optional[str] = Field(None, description="Tipo de publicación (JOURNAL_GENERAL, JOURNAL_AFILIACIONES, HANDBOOKS, SOLO_ARTICULOS)")
    revista: Optional[Revista] = Field(None, description="Información de la revista (para Journals)")
    articulos: Optional[List[Articulo]] = Field(None, description="Lista de artículos (para Journals)")
    handbook: Optional[Handbook] = Field(None, description="Información del handbook (para Handbooks)")
    booklet: Optional[Booklet] = Field(None, description="Información del booklet (para Booklets)")
    soloArticulos: Optional[SoloArticulos] = Field(None, description="Información para solo artículos (para SOLO_ARTICULOS)")
    
    @validator('editorial')
    def validar_editorial(cls, v):
        v = v.upper().strip()
        editoriales_validas = listar_editoriales()
        if v not in editoriales_validas:
            raise ValueError(f"Editorial inválida. Opciones válidas: {', '.join(editoriales_validas)}")
        return v
    
    @validator('tipoPublicacion')
    def validar_tipo_publicacion(cls, v):
        if v:
            v = v.upper().strip()
            tipos_validos = ['JOURNAL_GENERAL', 'JOURNAL_AFILIACIONES', 'HANDBOOKS', 'JOURNAL', 'BOOKLET', 'SOLO_ARTICULOS']
            if v not in tipos_validos:
                raise ValueError(f"Tipo de publicación inválido. Opciones válidas: {', '.join(tipos_validos)}")
            return v
        return v
    
    class Config:
        # Permitir validación personalizada después de que todos los campos estén asignados
        validate_assignment = True


# Crear aplicación FastAPI
app = FastAPI(
    title="Generador de Archivos PHP para Revistas Académicas",
    description="API para generar archivos PHP de publicación de artículos",
    version="1.0.0"
)

# Configurar CORS para desarrollo
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:3000"],  # URLs del frontend
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Crear directorio output si no existe
OUTPUT_DIR = Path("../output")
OUTPUT_DIR.mkdir(exist_ok=True)

# Crear subdirectorios para cada editorial
for editorial in listar_editoriales():
    (OUTPUT_DIR / editorial).mkdir(exist_ok=True)


@app.get("/")
async def root():
    """Endpoint raíz con información de la API."""
    return {
        "mensaje": "API Generador de Archivos PHP para Revistas Académicas",
        "version": "1.0.0",
        "endpoints": {
            "health": "/health",
            "editoriales": "/api/editoriales",
            "generar": "/api/generate (POST)"
        }
    }


@app.get("/health")
async def health_check():
    """Health check del servidor."""
    return {
        "status": "healthy",
        "service": "php-generator-api",
        "version": "1.0.0"
    }


@app.get("/api/editoriales")
async def obtener_editoriales():
    """
    Obtiene la lista de editoriales disponibles.
    
    Returns:
        Lista de nombres de editoriales
    """
    try:
        editoriales = listar_editoriales()
        return {
            "success": True,
            "editoriales": editoriales,
            "total": len(editoriales)
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error al obtener editoriales: {str(e)}")


@app.post("/api/generate")
async def generar_archivo(request: GenerarRequest):
    """
    Genera un archivo PHP con la información proporcionada.
    
    Args:
        request: Datos de la revista y artículos
        
    Returns:
        Información del archivo generado y el código PHP
    """
    try:
        # Construir datos según el tipo de publicación
        datos = {
            "editorial": request.editorial,
            "tipoPublicacion": request.tipoPublicacion
        }
        
        # Agregar datos específicos según el tipo
        if request.tipoPublicacion == "HANDBOOKS":
            datos["handbook"] = request.handbook.dict() if request.handbook else None
        elif request.tipoPublicacion == "BOOKLET":
            datos["booklet"] = request.booklet.dict() if request.booklet else None
        elif request.tipoPublicacion == "SOLO_ARTICULOS":
            datos["soloArticulos"] = request.soloArticulos.dict() if request.soloArticulos else None
            datos["articulos"] = [art.dict() for art in request.articulos] if request.articulos else []
        else:
            datos["revista"] = request.revista.dict() if request.revista else None
            datos["articulos"] = [art.dict() for art in request.articulos] if request.articulos else []
        
        # Generar código PHP
        codigo_php, nombre_archivo = generar_php(datos)
        
        # Guardar archivo en la carpeta correspondiente
        ruta_archivo = OUTPUT_DIR / request.editorial / nombre_archivo
        
        with open(ruta_archivo, 'w', encoding='utf-8') as f:
            f.write(codigo_php)
        
        # Determinar total de artículos
        total_articulos = 0
        if request.tipoPublicacion == "HANDBOOKS" and request.handbook:
            total_articulos = len(request.handbook.articulos)
        elif request.tipoPublicacion == "BOOKLET" and request.booklet:
            # Contar todos los artículos de todas las áreas
            total_articulos = sum(len(area.articulos) for area in request.booklet.areas)
        elif request.articulos:
            total_articulos = len(request.articulos)
        
        return JSONResponse(
            status_code=200,
            content={
                "success": True,
                "mensaje": "Archivo PHP generado exitosamente",
                "filename": nombre_archivo,
                "filepath": str(ruta_archivo),
                "editorial": request.editorial,
                "total_articulos": total_articulos,
                "content": codigo_php
            }
        )
        
    except ValueError as e:
        raise HTTPException(status_code=400, detail=f"Error de validación: {str(e)}")
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error al generar archivo: {str(e)}")


@app.get("/api/download/{editorial}/{filename}")
async def descargar_archivo(editorial: str, filename: str):
    """
    Descarga un archivo PHP generado previamente.
    
    Args:
        editorial: Nombre de la editorial
        filename: Nombre del archivo
        
    Returns:
        Archivo PHP para descarga
    """
    try:
        editorial = editorial.upper()
        
        # Validar editorial
        if editorial not in listar_editoriales():
            raise HTTPException(status_code=400, detail="Editorial inválida")
        
        # Construir ruta del archivo
        ruta_archivo = OUTPUT_DIR / editorial / filename
        
        # Verificar que el archivo existe
        if not ruta_archivo.exists():
            raise HTTPException(status_code=404, detail="Archivo no encontrado")
        
        return FileResponse(
            path=str(ruta_archivo),
            filename=filename,
            media_type="application/x-php"
        )
        
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error al descargar archivo: {str(e)}")


# Manejo de errores globales
@app.exception_handler(Exception)
async def exception_handler(request, exc):
    """Manejador global de excepciones."""
    return JSONResponse(
        status_code=500,
        content={
            "success": False,
            "mensaje": "Error interno del servidor",
            "error": str(exc)
        }
    )


if __name__ == "__main__":
    print("Iniciando servidor FastAPI...")
    print("Servidor disponible en: http://localhost:8001")
    print("Documentacion API: http://localhost:8001/docs")
    print("Health check: http://localhost:8001/health")
    print("\nPresiona CTRL+C para detener el servidor\n")
    
    uvicorn.run(
        app,
        host="0.0.0.0",
        port=8001,
        log_level="info"
    )
