"""
Template específico para ECORFAN Handbooks.
Genera código PHP según el formato requerido por ECORFAN.
"""

def generar_ecorfan_handbook(datos):
    """
    Genera el código PHP para un Handbook de ECORFAN.
    
    Args:
        datos: Diccionario con:
            - handbook: {
                titulo_handbook: str,
                numero_tomo: int,
                nombre_base_archivos: str,
                articulos: [{
                    titulo: str,
                    autores: str,
                    incluirCrossmarkPlumX: bool
                }]
            }
    
    Returns:
        tuple: (codigo_php, nombre_archivo)
    """
    handbook = datos.get('handbook', {})
    
    titulo_handbook = handbook.get('titulo_handbook', '')
    numero_tomo = handbook.get('numero_tomo', '1')
    nombre_base_archivos = handbook.get('nombre_base_archivos', '')
    articulos = handbook.get('articulos', [])
    incluir_crossmark_global = handbook.get('incluirCrossmarkPlumX', False)
    
    # Debug: verificar valor del checkbox
    print(f"DEBUG: incluirCrossmarkPlumX = {incluir_crossmark_global} (tipo: {type(incluir_crossmark_global)})")
    
    # Generar nombre de archivo
    titulo_sanitizado = titulo_handbook.replace(' ', '_').replace(',', '')[:50]
    nombre_archivo = f"Handbook_{titulo_sanitizado}_T{numero_tomo}.php"
    
    # Iniciar código PHP
    codigo = """<?php
    include('header.php');
?>
"""
    
    # Agregar título del handbook
    codigo += f"""<div class = "parrafoX">
      <center>
         <b>Handbooks</b> | <b>{titulo_handbook}</b> <br/> Tomo {numero_tomo}
      </center>
</div>

    <div class = "parrafoX" style="margin: 4em;">
    \t
"""
    
    # Generar cada artículo
    for idx, articulo in enumerate(articulos, start=1):
        titulo_articulo = articulo.get('titulo', '')
        autores = articulo.get('autores', '')
        
        # Usar el valor global en lugar del individual
        incluir_crossmark = incluir_crossmark_global
        
        # Generar ruta del PDF
        pdf_path = f"/handbooks/{nombre_base_archivos}/{nombre_base_archivos}_{idx}.pdf"
        
        codigo += f"""\t\t    <table style="border-collapse: collapse; border: none; width: 100%; table-layout: fixed;">
                <tr style="border: none;">
                    <td style="border: none; width: 40%;">
                        <strong>{titulo_articulo}</strong> <br>
                        {autores}
                    </td>
                    <td style="border: none; padding: 10px; width: 5%;">
                        <a href="{pdf_path}" target="_blank">
                            <img src="images/pdf.png" height="50">
                        </a>
                    </td>
"""
        
        # Agregar enlaces adicionales si está marcado
        if incluir_crossmark:
            codigo += """                    <td style="border: none; padding: 10px; text-align: center; width: 4%;">
                        <a href="https://www.facebook.com/share/p/gFGchn1jPZae7gys/" target="_blank">
                            <img src="/images/facebook.png" height="25" style="padding: 0.2em;">
                        </a>
                        <a href="https://x.com/SocialEcorfan/status/1842473700018274487" target="_blank">
                            <img src="/images/twitter.png" height="15" style="padding: 0.2em;">
                        </a>
                    </td>
                    <td style="border: none; padding: 10px; width: 5%;">
                        <a href="https://crossmark.crossref.org/dialog/?doi=10.35429/H.2024.2.1.17&domain=pdf&date_stamp=2024-12-31" target="_blank">
                            <img src="/images/CROSSMARK_Color_square.png" height="50">
                        </a>
                    </td>
                    <td style="border: none; width: 5%;">
                        <a href="https://plu.mx/plum/a/?doi=10.35429/H.2024.17.1.10" class="plumx-plum-print-popup" data-popup="right" height="50"></a>
                    </td>
"""
        else:
            codigo += """                    <!-- <td style="border: none; padding: 10px; text-align: center; width: 4%;">
                        <a href="https://www.facebook.com/share/p/gFGchn1jPZae7gys/" target="_blank">
                            <img src="/images/facebook.png" height="25" style="padding: 0.2em;">
                        </a>
                        <a href="https://x.com/SocialEcorfan/status/1842473700018274487" target="_blank">
                            <img src="/images/twitter.png" height="15" style="padding: 0.2em;">
                        </a>
                    </td> -->
                    <!-- td style="border: none; padding: 10px; width: 5%;">
                        <a href="https://crossmark.crossref.org/dialog/?doi=10.35429/H.2024.2.1.17&domain=pdf&date_stamp=2024-12-31" target="_blank">
                            <img src="/images/CROSSMARK_Color_square.png" height="50">
                        </a>
                    </td -->
                    <!-- <td style="border: none; width: 5%;">
                        <a href="https://plu.mx/plum/a/?doi=10.35429/H.2024.17.1.10" class="plumx-plum-print-popup" data-popup="right" height="50"></a>
                    </td> -->
"""
        
        codigo += """                </tr>
            </table>  
\t\t\t<hr align = center size="1" width=750 color=#C5C1C1 noshade/><p>&nbsp;</p>

"""
        
        # Separador solo si no es el último artículo (opcional, ya está incluido arriba)
    
    # Agregar pie de página
    codigo += """\t\t
\t\t<p>
\t\t\t<p><a href="handbooks.php"><strong>Regresar</strong></a></p>
\t\t</p>
    \t\t
    </div>
        
<br/><br/><br/>
<?php
include('cintilloHandbooks.php');
?>
"""
    
    return codigo, nombre_archivo
