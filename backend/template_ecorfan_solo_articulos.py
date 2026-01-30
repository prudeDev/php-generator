"""
Template específico para generar solo código de artículos de ECORFAN.
Genera únicamente el código HTML de los artículos sin la estructura completa del PHP.
"""

def generar_ecorfan_solo_articulos(datos):
    """
    Genera solo el código HTML de los artículos para ECORFAN.
    
    Args:
        datos: Diccionario con:
            - soloArticulos: {
                nombre_base_pdf: str,
                ruta_base: str,
                incluirCrossmark: bool,
                incluirPlumX: bool,
                incluirRedesSociales: bool
            }
            - articulos: [{
                titulo: str,
                autores: str,
                instituciones: [str]
            }]
    
    Returns:
        tuple: (codigo_html, nombre_archivo)
    """
    solo_articulos = datos.get('soloArticulos', {})
    articulos = datos.get('articulos', [])
    
    nombre_base_pdf = solo_articulos.get('nombre_base_pdf', '')
    ruta_base = solo_articulos.get('ruta_base', '')
    numero_inicial = solo_articulos.get('numero_inicial', 1)  # Por defecto empieza en 1
    incluir_crossmark = solo_articulos.get('incluirCrossmarkPlumX', False)
    
    
    # Generar nombre de archivo
    nombre_archivo = f"articulos_{nombre_base_pdf}.txt"
    
    # Iniciar código HTML
    codigo = ""
    
    # Generar cada artículo empezando desde numero_inicial
    for idx, articulo in enumerate(articulos, start=int(numero_inicial)):
        titulo_articulo = articulo.get('titulo', '')
        autores = articulo.get('autores', '')
        instituciones = articulo.get('instituciones', [])
        
        # Generar nombre del PDF usando el índice actual
        pdf_nombre = f"{nombre_base_pdf}_{idx}.pdf"
        pdf_path = f"{ruta_base}{pdf_nombre}"
        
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
        
        # Agregar redes sociales si está habilitado
        if incluir_crossmark:
            codigo += """                <td style="border: none; padding: 10px; text-align: center;">
                    <a href="https://www.facebook.com/share/p/1G8y169cmt/" target="_blank">
                        <img src="/images/facebook.png" height="25" style="padding: 0.2em;"> </a>
                    <a href="https://x.com/SocialEcorfan/status/1871643396768739378" target="_blank">
                        <img src="/images/twitter.png" height="15" style="padding: 0.2em;"> </a>
                </td>
"""
        else:
            codigo += """                <!-- <td style="border: none; padding: 10px; text-align: center;">
                    <a href="https://www.facebook.com/share/p/1G8y169cmt/" target="_blank">
                        <img src="/images/facebook.png" height="25" style="padding: 0.2em;"> </a>
                    <a href="https://x.com/SocialEcorfan/status/1871643396768739378" target="_blank">
                        <img src="/images/twitter.png" height="15" style="padding: 0.2em;"> </a>
                </td> -->
"""
        
        # Agregar Crossmark si está habilitado
        if incluir_crossmark:
            codigo += """                <td style="border: none; padding: 10px;">
                    <a href="https://crossmark.crossref.org/dialog/?doi=10.35429/JIT.2024.11.31.1.9&domain=pdf&date_stamp=2024-12-31" target="_blank">
                        <img src="/images/CROSSMARK_Color_square.png" height="50"> </a>
                </td>
"""
        else:
            codigo += """                <!-- <td style="border: none; padding: 10px;">
                    <a href="https://crossmark.crossref.org/dialog/?doi=10.35429/JIT.2024.11.31.1.9&domain=pdf&date_stamp=2024-12-31" target="_blank">
                        <img src="/images/CROSSMARK_Color_square.png" height="50"> </a>
                </td> -->
"""
        
        # Agregar PlumX si está habilitado
        if incluir_crossmark:
            codigo += """                <td style="border: none;">
                    <a href="https://plu.mx/plum/a/?doi=10.35429/JIT.2024.11.31.1.9" class="plumx-plum-print-popup" data-popup="right" height="50"></a>
                </td>
"""
        else:
            codigo += """                <!-- <td style="border: none;">
                    <a href="https://plu.mx/plum/a/?doi=10.35429/JIT.2024.11.31.1.9" class="plumx-plum-print-popup" data-popup="right" height="50"></a>
                </td> -->
"""
        
        codigo += """            </tr>
        </table>
        <hr align=center size="1" width=750 color=#C5C1C1 noshade />
        <p>&nbsp;</p>

"""
    
    return codigo, nombre_archivo
