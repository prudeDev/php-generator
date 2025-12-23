"""
Template específico para RINOE.
Genera código PHP según el formato requerido por RINOE.
"""

def generar_rinoe(datos):
    """
    Genera el código PHP para una revista de RINOE.
    
    Args:
        datos: Diccionario con:
            - revista: {
                nombre: str,
                volumen: str,
                numero: str,
                ruta_base: str,
                url_regresar: str,
                nombre_base_pdf: str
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
    ruta_base = revista.get('ruta_base', '')
    url_regresar = revista.get('url_regresar', '')
    nombre_base_pdf = revista.get('nombre_base_pdf', '')
    
    # Generar nombre de archivo
    nombre_sanitizado = nombre_revista.replace(' ', '_').replace(',', '')[:50]
    nombre_archivo = f"{nombre_sanitizado}_V{volumen}_N{numero}.php"
    
    # Iniciar código PHP
    codigo = """<?php
  include '../header.php';
?>
"""
    
    # Agregar estructura principal
    codigo += f"""  <div class="container">
    <div class="blog-header"></div>
    <div class="row">
      <div class="col-sm-10 col-sm-offset-1">
        <div class="row">
          <div class="jumbotron">
            <h2 class="display-3">{nombre_revista}</h2>
          </div>
        </div>

        <div class="row">
          <div class="col-lg-12">
            <div class="panel panel-default">
              <div class="panel-body">
                <p><strong>Volume {volumen} Issue {numero}</strong></p>
                
"""
    
    # Generar cada artículo
    for idx, articulo in enumerate(articulos, start=1):
        titulo_articulo = articulo.get('titulo', '')
        autores = articulo.get('autores', '')
        instituciones = articulo.get('instituciones', [])
        
        # Generar ruta del PDF
        pdf_path = f"{ruta_base}{nombre_base_pdf}_{idx}.pdf"
        
        codigo += f"""                <div class="row">
                  <div class="col-lg-8">
                  {titulo_articulo}
                  <i>{autores}</i><br>
"""
        
        # Agregar instituciones
        for institucion in instituciones:
            codigo += f"""                  <i>{institucion}</i><br>
"""
        
        codigo += f"""                  </div>
                  <div class="col-lg-4">
                    <a href="{pdf_path}" target="_blank">
                    <h4><i class="fa fa-file-o" aria-hidden="true"></i> View</h4></a>
                  </div>
                </div>
                <hr>
                
"""
    
    # Cerrar estructura
    codigo += f"""              </div>
              <div class="panel-footer">
                <a href="{url_regresar}">
                <h4><i class="fa fa-arrow-circle-left" aria-hidden="true"></i> Back to journal</h4></a>
              </div>
            </div>
          </div>
        </div>
        <hr class="my-4">
      </div>
    </div>
  </div>
  <?php
  include '../footer.php';
?>
"""
    
    return codigo, nombre_archivo
