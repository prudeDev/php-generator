"""
Módulo de generación de código PHP para revistas académicas.
Genera archivos PHP con estructura HTML para publicación de artículos.

En los booklets cambiar lo del nobre del archivo, hacer que la mayoria de los casos sean autoincrementables los numero de los pdfs

En mervid cambiar la ruta de regreso
"""

import re
from datetime import datetime
from typing import List, Dict, Any
from templates import obtener_template
from template_ecorfan_handbook import generar_ecorfan_handbook
from template_ecorfan_journal_general import generar_ecorfan_journal_general
from template_ecorfan_journal_afiliaciones import generar_ecorfan_journal_afiliaciones
from template_ecorfan_solo_articulos import generar_ecorfan_solo_articulos
from template_rinoe import generar_rinoe
from template_rinoe_booklet import generar_rinoe_booklet
from template_marvid_booklet import generar_marvid_booklet



def sanitizar_nombre_archivo(texto: str) -> str:
    """
    Sanitiza un texto para usarlo como nombre de archivo.
    
    Args:
        texto: Texto a sanitizar
        
    Returns:
        Texto sanitizado sin caracteres especiales
    """
    # Remover caracteres especiales, mantener solo letras, números y espacios
    texto = re.sub(r'[^\w\s-]', '', texto)
    # Reemplazar espacios por guiones bajos
    texto = re.sub(r'\s+', '_', texto)
    # Convertir a título (primera letra mayúscula)
    return texto.strip()


def escapar_html(texto: str) -> str:
    """
    Escapa caracteres especiales para HTML.
    
    Args:
        texto: Texto a escapar
        
    Returns:
        Texto con caracteres especiales escapados
    """
    return (texto
            .replace('&', '&amp;')
            .replace('<', '&lt;')
            .replace('>', '&gt;')
            .replace('"', '&quot;')
            .replace("'", '&#039;'))


def generar_nombre_pdf(nombre_base: str, numero: int) -> str:
    """
    Genera el nombre del archivo PDF para un artículo.
    
    Args:
        nombre_base: Nombre base del PDF (ej: "JIT")
        numero: Número del artículo
        
    Returns:
        Nombre del PDF (ej: "JIT-01.pdf")
    """
    return f"{nombre_base}-{numero:02d}.pdf"


def generar_header(revista: Dict[str, Any], template: Dict[str, Any]) -> str:
    """
    Genera el encabezado HTML del archivo PHP.
    
    Args:
        revista: Diccionario con información de la revista
        template: Plantilla de la editorial
        
    Returns:
        String con el código HTML del header
    """
    nombre_revista = escapar_html(revista['nombre'])
    volumen = escapar_html(str(revista['volumen']))
    numero = escapar_html(str(revista['numero']))
    fecha = escapar_html(revista.get('fecha', 'January-December'))
    año = escapar_html(str(revista['año']))
    
    color_primario = template['colores']['primario']
    color_secundario = template['colores']['secundario']
    
    header = f"""<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="description" content="{nombre_revista} - Volumen {volumen} Número {numero}">
    <meta name="keywords" content="revista académica, {template['nombre']}, artículos científicos">
    <title>{nombre_revista} V{volumen} N{numero}</title>
    <style>
        * {{
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }}
        
        body {{
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
            color: #333;
            line-height: 1.6;
            padding: 20px;
        }}
        
        .container {{
            max-width: 1200px;
            margin: 0 auto;
            background: white;
            border-radius: 12px;
            box-shadow: 0 10px 40px rgba(0,0,0,0.1);
            overflow: hidden;
        }}
        
        .header {{
            background: linear-gradient(135deg, {color_primario} 0%, {color_secundario} 100%);
            color: white;
            padding: 40px;
            text-align: center;
        }}
        
        .header h1 {{
            font-size: 2.5em;
            margin-bottom: 10px;
            text-shadow: 2px 2px 4px rgba(0,0,0,0.2);
        }}
        
        .header .info {{
            font-size: 1.2em;
            opacity: 0.95;
        }}
        
        .back-button {{
            display: inline-block;
            margin: 20px 0;
            padding: 12px 30px;
            background: white;
            color: {color_primario};
            text-decoration: none;
            border-radius: 25px;
            font-weight: bold;
            transition: all 0.3s ease;
            box-shadow: 0 4px 15px rgba(0,0,0,0.2);
        }}
        
        .back-button:hover {{
            transform: translateY(-2px);
            box-shadow: 0 6px 20px rgba(0,0,0,0.3);
        }}
        
        .content {{
            padding: 40px;
        }}
        
        .articulo {{
            margin-bottom: 40px;
            padding: 30px;
            background: #f8f9fa;
            border-radius: 8px;
            border-left: 5px solid {color_primario};
            transition: all 0.3s ease;
        }}
        
        .articulo:hover {{
            transform: translateX(5px);
            box-shadow: 0 5px 20px rgba(0,0,0,0.1);
        }}
        
        .articulo h2 {{
            color: {color_primario};
            font-size: 1.8em;
            margin-bottom: 15px;
        }}
        
        .autores {{
            color: #555;
            font-style: italic;
            margin-bottom: 10px;
            font-size: 1.1em;
        }}
        
        .instituciones {{
            color: #666;
            margin-bottom: 15px;
            line-height: 1.8;
        }}
        
        .institucion {{
            display: block;
            padding-left: 20px;
            position: relative;
        }}
        
        .institucion:before {{
            content: "•";
            position: absolute;
            left: 5px;
            color: {color_primario};
            font-weight: bold;
        }}
        
        .pdf-link {{
            display: inline-block;
            margin-top: 15px;
            padding: 10px 25px;
            background: linear-gradient(135deg, {color_primario} 0%, {color_secundario} 100%);
            color: white;
            text-decoration: none;
            border-radius: 5px;
            font-weight: bold;
            transition: all 0.3s ease;
        }}
        
        .pdf-link:hover {{
            transform: scale(1.05);
            box-shadow: 0 4px 12px rgba(0,0,0,0.2);
        }}
        
        .footer {{
            background: #2c3e50;
            color: white;
            padding: 40px;
            text-align: center;
        }}
        
        .footer-section {{
            margin: 20px 0;
        }}
        
        .footer-section h3 {{
            color: {color_secundario};
            margin-bottom: 15px;
        }}
        
        .footer a {{
            color: {color_secundario};
            text-decoration: none;
            margin: 0 10px;
            transition: color 0.3s ease;
        }}
        
        .footer a:hover {{
            color: white;
        }}
        
        @media (max-width: 768px) {{
            .header h1 {{
                font-size: 1.8em;
            }}
            
            .articulo {{
                padding: 20px;
            }}
            
            .articulo h2 {{
                font-size: 1.4em;
            }}
        }}
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h1>{nombre_revista}</h1>
            <div class="info">
                <p>Volumen {volumen} - Número {numero}</p>
                <p>{fecha} {año}</p>
            </div>
            <a href="{revista['url_regresar']}" class="back-button">← Regresar</a>
        </div>
        
        <div class="content">
"""
    
    return header


def generar_articulo(articulo: Dict[str, Any], numero: int, ruta_base: str, nombre_base_pdf: str) -> str:
    """
    Genera el HTML para un artículo individual.
    
    Args:
        articulo: Diccionario con datos del artículo
        numero: Número del artículo
        ruta_base: Ruta base donde se encuentran los PDFs
        nombre_base_pdf: Nombre base para los archivos PDF
        
    Returns:
        String con el código HTML del artículo
    """
    titulo = escapar_html(articulo['titulo'])
    autores = escapar_html(articulo['autores'])
    instituciones = articulo['instituciones']
    
    pdf_nombre = generar_nombre_pdf(nombre_base_pdf, numero)
    pdf_url = f"{ruta_base}{pdf_nombre}"
    
    instituciones_html = ""
    for institucion in instituciones:
        inst_escapada = escapar_html(institucion)
        instituciones_html += f'                <span class="institucion">{inst_escapada}</span>\n'
    
    articulo_html = f"""            <div class="articulo">
                <h2>{titulo}</h2>
                <p class="autores">{autores}</p>
                <div class="instituciones">
{instituciones_html}                </div>
                <a href="{pdf_url}" class="pdf-link" target="_blank">📄 Descargar PDF</a>
            </div>
"""
    
    return articulo_html


def generar_footer(template: Dict[str, Any]) -> str:
    """
    Genera el pie de página con enlaces y redes sociales.
    
    Args:
        template: Plantilla de la editorial
        
    Returns:
        String con el código HTML del footer
    """
    redes_sociales = template['redes_sociales']
    sistemas_ref = template['sistemas_referencia']
    
    footer = f"""        </div>
        
        <div class="footer">
            <div class="footer-section">
                <h3>Redes Sociales</h3>
                <p>
"""
    
    # Agregar redes sociales
    for red, url in redes_sociales.items():
        footer += f'                    <a href="{url}" target="_blank">{red.capitalize()}</a>\n'
    
    footer += """                </p>
            </div>
            
            <div class="footer-section">
                <h3>Sistemas de Referencia</h3>
                <p>
"""
    
    # Agregar sistemas de referencia
    for sistema in sistemas_ref:
        footer += f'                    <a href="{sistema["url"]}" target="_blank">{sistema["nombre"]}</a>\n'
    
    footer += f"""                </p>
            </div>
            
            <div class="footer-section">
                <p>&copy; {datetime.now().year} {template['nombre']}. Todos los derechos reservados.</p>
            </div>
        </div>
    </div>
</body>
</html>"""
    
    return footer


def generar_php(datos: Dict[str, Any]) -> tuple[str, str]:
    """
    Función principal que genera el código PHP completo.
    
    Args:
        datos: Diccionario con todos los datos necesarios:
            - editorial: Nombre de la editorial
            - tipoPublicacion: Tipo de publicación (opcional)
            - revista: Datos de la revista (para Journals)
            - articulos: Lista de artículos (para Journals)
            - handbook: Datos del handbook (para Handbooks)
            
    Returns:
        Tupla (codigo_php, nombre_archivo)
        
    Raises:
        ValueError: Si faltan datos requeridos
    """
    # Validar datos requeridos
    if 'editorial' not in datos:
        raise ValueError("Falta el campo 'editorial'")
    
    editorial = datos['editorial']
    tipo_publicacion = datos.get('tipoPublicacion', '')
    
    # Debug
    print(f"DEBUG generador.py: editorial={editorial}, tipoPublicacion='{tipo_publicacion}'")
    
    # Si es ECORFAN Handbook, usar template específico
    if editorial == 'ECORFAN' and tipo_publicacion == 'HANDBOOKS':
        if 'handbook' not in datos:
            raise ValueError("Falta el campo 'handbook' para Handbooks")
        return generar_ecorfan_handbook(datos)
    
    # Si es ECORFAN Journal General, usar template específico  
    if editorial == 'ECORFAN' and tipo_publicacion == 'JOURNAL_GENERAL':
        if 'revista' not in datos or 'articulos' not in datos:
            raise ValueError("Faltan los campos 'revista' o 'articulos' para Journal General")
        return generar_ecorfan_journal_general(datos)
    
    # Si es ECORFAN Journal Afiliaciones, usar template específico
    if editorial == 'ECORFAN' and tipo_publicacion == 'JOURNAL_AFILIACIONES':
        if 'revista' not in datos or 'articulos' not in datos:
            raise ValueError("Faltan los campos 'revista' o 'articulos' para Journal Afiliaciones")
        return generar_ecorfan_journal_afiliaciones(datos)
    
    # Si es ECORFAN Solo Artículos, usar template específico
    if editorial == 'ECORFAN' and tipo_publicacion == 'SOLO_ARTICULOS':
        if 'soloArticulos' not in datos or 'articulos' not in datos:
            raise ValueError("Faltan los campos 'soloArticulos' o 'articulos' para Solo Artículos")
        return generar_ecorfan_solo_articulos(datos)
    
    # Si es RINOE, usar template específico
    if editorial == 'RINOE':
        tipo_publicacion = datos.get('tipoPublicacion', '')
        
        # Si es BOOKLET, usar template de booklet
        if tipo_publicacion == 'BOOKLET':
            if 'booklet' not in datos:
                raise ValueError("Falta el campo 'booklet' para Booklet")
            return generar_rinoe_booklet(datos)
        
        # Si es JOURNAL o no tiene tipo, usar template normal
        if 'revista' not in datos or 'articulos' not in datos:
            raise ValueError("Faltan los campos 'revista' o 'articulos' para RINOE Journal")
        return generar_rinoe(datos)
    
    # Si es MARVID, usar template específico
    if editorial == 'MARVID':
        tipo_publicacion = datos.get('tipoPublicacion', '')
        
        # Si es BOOKLET, usar template de booklet de MARVID
        if tipo_publicacion == 'BOOKLET':
            if 'booklet' not in datos:
                raise ValueError("Falta el campo 'booklet' para Booklet")
            return generar_marvid_booklet(datos)
        
        # Si hay otros tipos en el futuro, agregar aquí
        raise ValueError("Tipo de publicación no soportado para MARVID")
    
    # Flujo normal para Journals
    if 'revista' not in datos:
        raise ValueError("Falta el campo 'revista'")
    if 'articulos' not in datos:
        raise ValueError("Falta el campo 'articulos'")
    
    revista = datos['revista']
    articulos = datos['articulos']
    
    # Validar campos de revista
    campos_requeridos = ['nombre', 'volumen', 'numero', 'año', 'ruta_base', 'url_regresar', 'nombre_base_pdf']
    for campo in campos_requeridos:
        if campo not in revista:
            raise ValueError(f"Falta el campo '{campo}' en revista")
    
    # Obtener template de la editorial
    template = obtener_template(editorial)
    
    # Generar nombre del archivo
    nombre_revista_sanitizado = sanitizar_nombre_archivo(revista['nombre'])
    nombre_archivo = f"{nombre_revista_sanitizado}_V{revista['volumen']}_N{revista['numero']}.php"
    
    # Generar el código PHP
    codigo = "<?php\n"
    codigo += f"// Archivo generado automáticamente el {datetime.now().strftime('%Y-%m-%d %H:%M:%S')}\n"
    codigo += f"// Editorial: {editorial}\n"
    codigo += f"// Revista: {revista['nombre']}\n"
    codigo += "?>\n\n"
    
    # Agregar header
    codigo += generar_header(revista, template)
    
    # Agregar artículos
    for idx, articulo in enumerate(articulos, start=1):
        codigo += generar_articulo(
            articulo,
            idx,
            revista['ruta_base'],
            revista['nombre_base_pdf']
        )
    
    # Agregar footer
    codigo += generar_footer(template)
    
    return codigo, nombre_archivo
