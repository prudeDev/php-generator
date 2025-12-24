"""
Template específico para MARVID Booklets.
Genera código PHP según el formato requerido por MARVID para booklets.
Similar a RINOE pero con diferentes includes (sin ../)
"""

def generar_marvid_booklet(datos):
    """
    Genera el código PHP para un Booklet de MARVID.
    
    Args:
        datos: Diccionario con:
            - booklet: {
                titulo_booklet: str,
                ruta_base: str,
                url_regresar: str,
                areas: [{
                    nombre: str,
                    carpeta: str,
                    articulos: [{
                        titulo: str,
                        autores: str,
                        numero_archivo: str
                    }]
                }]
            }
    
    Returns:
        tuple: (codigo_php, nombre_archivo)
    """
    booklet = datos.get('booklet', {})
    
    titulo_booklet = booklet.get('titulo_booklet', '')
    ruta_base = booklet.get('ruta_base', '')
    url_regresar = booklet.get('url_regresar', 'booklets')
    
    # Agregar / al inicio si no lo tiene
    if url_regresar and not url_regresar.startswith('/'):
        url_regresar = '/' + url_regresar
    
    areas = booklet.get('areas', [])
    
    # Generar nombre de archivo
    nombre_sanitizado = titulo_booklet.replace(' ', '_').replace(',', '')[:50]
    nombre_archivo = f"Booklet_{nombre_sanitizado}.php"
    
    # Iniciar código PHP - MARVID usa include sin ../
    codigo = """<?php
  include 'header.php';
?>
"""
    
    # Agregar estructura principal
    codigo += f"""  <div class="container">
    <div class="blog-header"></div>
    <div class="row">
      <div class="col-sm-10 col-sm-offset-1">
        <div class="row">
          <div class="col-md-12 justify">
            <h2>{titulo_booklet}</h2><br>
          </div>
        </div>
        <div class="row">
          <div class="col-lg-12">
            <div class="panel panel-default">
"""
    
    # Generar cada área con sus artículos
    for area in areas:
        nombre_area = area.get('nombre', '')
        carpeta_area = area.get('carpeta', '')
        articulos = area.get('articulos', [])
        
        codigo += f"""              <div class="panel-body">
                <p><strong>{nombre_area}</strong></p>
"""
        
        # Generar cada artículo del área
        for articulo in articulos:
            titulo_articulo = articulo.get('titulo', '')
            autores = articulo.get('autores', '')
            numero_archivo = articulo.get('numero_archivo', '001')
            
            # Generar ruta del PDF
            pdf_path = f"{ruta_base}{carpeta_area}/ECOR-{numero_archivo}.pdf"
            
            codigo += f"""                <div class="row">
                  <div class="col-lg-8">
                    {titulo_articulo} <br>
                     <i>{autores}</i>
                  </div>
                  <div class="col-lg-4">
                    <a href="{pdf_path}" target="_blank">
                    <h4><i class="fa fa-file-o" aria-hidden="true"></i> View</h4></a>
                  </div>
                </div>
                <hr>
                
"""
        
        codigo += """                
                
              </div>
"""
    
    # Cerrar estructura - MARVID usa include sin ../
    codigo += f"""              <div class="panel-footer">
                <a href="{url_regresar}">
                <h4><i class="fa fa-arrow-circle-left" aria-hidden="true"></i> Back to booklet</h4></a>
              </div>
            </div>
          </div>
        </div>
        <hr class="my-4">
      </div>
    </div>
  </div>
  <?php
  include 'footer.php';
?>
"""
    
    return codigo, nombre_archivo
