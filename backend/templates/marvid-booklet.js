/**
 * Template específico para MARVID Booklets.
 * Genera código PHP según el formato requerido por MARVID para booklets.
 */

/**
 * Genera el código PHP para un Booklet de MARVID.
 * @param {Object} datos - Datos del booklet
 * @returns {Object} { codigo, nombreArchivo }
 */
export function generarMarvidBooklet(datos) {
  const booklet = datos.booklet || {};
  
  const tituloBooklet = booklet.titulo_booklet || '';
  const rutaBase = booklet.ruta_base || '';
  let urlRegresar = booklet.url_regresar || 'booklets';
  
  // Agregar / al inicio si no lo tiene
  if (urlRegresar && !urlRegresar.startsWith('/')) {
    urlRegresar = '/' + urlRegresar;
  }
  
  const areas = booklet.areas || [];
  
  // Generar nombre de archivo
  const nombreSanitizado = tituloBooklet.replace(/\s/g, '_').replace(/,/g, '').substring(0, 50);
  const nombreArchivo = `Booklet_${nombreSanitizado}.php`;
  
  // Iniciar código PHP - MARVID usa include sin ../
  let codigo = `<?php
  include 'header.php';
?>
`;
  
  // Agregar estructura principal
  codigo += `  <div class="container">
    <div class="blog-header"></div>
    <div class="row">
      <div class="col-sm-10 col-sm-offset-1">
        <div class="row">
          <div class="col-md-12 justify">
            <h2>${tituloBooklet}</h2><br>
          </div>
        </div>
        <div class="row">
          <div class="col-lg-12">
            <div class="panel panel-default">
`;
  
  // Generar cada área con sus artículos
  areas.forEach(area => {
    const nombreArea = area.nombre || '';
    const carpetaArea = area.carpeta || '';
    const articulos = area.articulos || [];
    
    codigo += `              <div class="panel-body">
                <p><strong>${nombreArea}</strong></p>
`;
    
    // Generar cada artículo del área
    articulos.forEach(articulo => {
      const tituloArticulo = articulo.titulo || '';
      const autores = articulo.autores || '';
      const numeroArchivo = articulo.numero_archivo || '001';
      
      // Generar ruta del PDF
      const pdfPath = `${rutaBase}${carpetaArea}/ECOR-${numeroArchivo}.pdf`;
      
      codigo += `                <div class="row">
                  <div class="col-lg-8">
                    ${tituloArticulo} <br>
                     <i>${autores}</i>
                  </div>
                  <div class="col-lg-4">
                    <a href="${pdfPath}" target="_blank">
                    <h4><i class="fa fa-file-o" aria-hidden="true"></i> View</h4></a>
                  </div>
                </div>
                <hr>
                
`;
    });
    
    codigo += `                
                
              </div>
`;
  });
  
  // Cerrar estructura - MARVID usa include sin ../
  codigo += `              <div class="panel-footer">
                <a href="${urlRegresar}">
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
`;
  
  return { codigo, nombreArchivo };
}
