"""
Template específico para ECORFAN Journal General.
Genera código PHP según el formato requerido por ECORFAN para revistas generales.
"""

def generar_ecorfan_journal_general(datos):
    """
    Genera el código PHP para un Journal General de ECORFAN.
    
    Args:
        datos: Diccionario con:
            - revista: {
                nombre: str,
                volumen: str,
                numero: str,
                año: int,
                fecha: str,
                ruta_base: str,
                url_regresar: str,
                nombre_base_pdf: str,
                incluirCrossmarkPlumX: bool (opcional, default True)
            }
            - articulos: [{
                titulo: str,
                autores: str,
                instituciones: [str]
            }]
    
    Returns:
        tuple: (codigo_php, nombre_archivo)
    """
    revista = datos.get('revista', {})
    articulos = datos.get('articulos', [])
    
    nombre_revista = revista.get('nombre', '')
    volumen = revista.get('volumen', '')
    numero = revista.get('numero', '')
    año = revista.get('año', '')
    fecha = revista.get('fecha', 'January-December')
    ruta_base = revista.get('ruta_base', '')
    url_regresar = revista.get('url_regresar', '')
    nombre_base_pdf = revista.get('nombre_base_pdf', '')
    incluir_crossmark = revista.get('incluirCrossmarkPlumX', True)  # Por defecto True
    
    # Debug
    print(f"DEBUG Journal General: incluirCrossmarkPlumX = {incluir_crossmark} (tipo: {type(incluir_crossmark)})")
    
    # Generar nombre de archivo
    nombre_sanitizado = nombre_revista.replace(' ', '_').replace(',', '')[:50]
    nombre_archivo = f"{nombre_sanitizado}_V{volumen}_N{numero}.php"
    
    # Iniciar código PHP
    codigo = """<?php
include('header.php');
?>
"""
    
    # Agregar inicio con título de revista
    codigo += f"""<div class="inicio" lang="es">
    <br><br><br><br><br>
    <b>{nombre_revista}</b><br />
    Volumen {volumen} N&uacute;mero {numero} - {fecha} {año}

    <div class="parrafo" style="margin: 4em; text-align: justify !important; width: 80% !important;">

"""
    
    # Generar cada artículo
    for idx, articulo in enumerate(articulos, start=1):
        titulo_articulo = articulo.get('titulo', '')
        autores = articulo.get('autores', '')
        instituciones = articulo.get('instituciones', [])
        
        # Generar ruta del PDF
        pdf_path = f"{ruta_base}{nombre_base_pdf}_{idx}.pdf"
        
        codigo += f"""        <table style="border-collapse: collapse; border: none;">
            <tr style="border: none;">
                <td style="border: none;">
                    <p><strong>{titulo_articulo}</strong></p>
                    <p style='text-indent: 3em'>{autores} 
"""
        
        # Agregar instituciones
        for institucion in instituciones:
            codigo += f"""                        <br><i>{institucion}</i>
"""
        
        codigo += f"""                        <p />
                        <center>
                </td>
                <td style="border: none; padding: 10px;">
                    <a href="{pdf_path}" target="_blank">
                        <img src="images/pdf.png" height="50"> </a>
                </td>
"""
        
        # Agregar enlaces de redes sociales y Crossmark según el checkbox
        if incluir_crossmark:
            # Enlaces activos (sin comentarios)
            codigo += """                <td style="border: none; padding: 10px; text-align: center;">
                    <a href="https://www.facebook.com/share/p/1G8y169cmt/" target="_blank">
                        <img src="/images/facebook.png" height="25" style="padding: 0.2em;"> </a>
                    <a href="https://x.com/SocialEcorfan/status/1871643396768739378" target="_blank">
                        <img src="/images/twitter.png" height="15" style="padding: 0.2em;"> </a>
                </td>
                <td style="border: none; padding: 10px;">
                    <a href="https://crossmark.crossref.org/dialog/?doi=10.35429/JIT.2024.11.31.1.9&domain=pdf&date_stamp=2024-12-31" target="_blank">
                        <img src="/images/CROSSMARK_Color_square.png" height="50"> </a>
                </td>
                <td style="border: none;">
                    <a href="https://plu.mx/plum/a/?doi=10.35429/JIT.2024.11.31.1.9" class="plumx-plum-print-popup" data-popup="right" height="50"></a>
                </td>
"""
        else:
            # Enlaces comentados
            codigo += """                <!-- <td style="border: none; padding: 10px; text-align: center;">
                    <a href="https://www.facebook.com/share/p/1G8y169cmt/" target="_blank">
                        <img src="/images/facebook.png" height="25" style="padding: 0.2em;"> </a>
                    <a href="https://x.com/SocialEcorfan/status/1871643396768739378" target="_blank">
                        <img src="/images/twitter.png" height="15" style="padding: 0.2em;"> </a>
                </td> -->
                <!-- <td style="border: none; padding: 10px;">
                    <a href="https://crossmark.crossref.org/dialog/?doi=10.35429/JIT.2024.11.31.1.9&domain=pdf&date_stamp=2024-12-31" target="_blank">
                        <img src="/images/CROSSMARK_Color_square.png" height="50"> </a>
                </td> -->
                <!-- <td style="border: none;">
                    <a href="https://plu.mx/plum/a/?doi=10.35429/JIT.2024.11.31.1.9" class="plumx-plum-print-popup" data-popup="right" height="50"></a>
                </td> -->
"""
        
        codigo += """            </tr>
        </table>
        <hr align=center size="1" width=750 color=#C5C1C1 noshade />
        <p>&nbsp;</p>

"""
    
    # Agregar pie de página
    codigo += f"""        <p>
        <p><a href="{url_regresar}"><strong>Regresar</strong></a></p>
        </p>

    </div>

</div>

<br /><br /><br />
<?php
include('cintillo_tecnologias_informacion.php');
?>
"""
    
    return codigo, nombre_archivo
