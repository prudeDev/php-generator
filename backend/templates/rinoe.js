/**
 * Template específico para RINOE.
 * Genera código PHP según el formato requerido por RINOE.
 */

/**
 * Genera el código PHP para una revista de RINOE.
 * @param {Object} datos - Datos de la revista y artículos
 * @returns {Object} { codigo, nombreArchivo }
 */
export function generarRinoe(datos) {
  const revista = datos.revista || {};
  const articulos = datos.articulos || [];
  
  const nombreRevista = revista.nombre || '';
  const volumen = revista.volumen || '';
  const numero = revista.numero || '';
  const rutaBase = revista.ruta_base || '';
  const urlRegresar = revista.url_regresar || '';
  const nombreBasePdf = revista.nombre_base_pdf || '';
  
  // Generar nombre de archivo
  const nombreSanitizado = nombreRevista.replace(/\s/g, '_').replace(/,/g, '').substring(0, 50);
  const nombreArchivo = `${nombreSanitizado}_V${volumen}_N${numero}.php`;
  
  // Iniciar código PHP
  let codigo = `<?php
  include '../header.php';
?>
`;
  
  // Agregar estructura principal
  codigo += `  <div class="container">
    <div class="blog-header"></div>
    <div class="row">
      <div class="col-sm-10 col-sm-offset-1">
        <div class="row">
          <div class="jumbotron">
            <h2 class="display-3">${nombreRevista}</h2>
          </div>
        </div>

        <div class="row">
          <div class="col-lg-12">
            <div class="panel panel-default">
              <div class="panel-body">
                <p><strong>Volume ${volumen} Issue ${numero}</strong></p>
                
`;
  
  // Generar cada artículo
  articulos.forEach((articulo, idx) => {
    const tituloArticulo = articulo.titulo || '';
    const autores = articulo.autores || '';
    const instituciones = articulo.instituciones || [];
    
    // Generar ruta del PDF
    const pdfPath = `${rutaBase}${nombreBasePdf}_${idx + 1}.pdf`;
    
    codigo += `                <div class="row">
                  <div class="col-lg-8">
                  ${tituloArticulo}
                  <i>${autores}</i><br>
`;
    
    // Agregar instituciones
    instituciones.forEach(institucion => {
      codigo += `                  <i>${institucion}</i><br>
`;
    });
    
    codigo += `                  </div>
                  <div class="col-lg-4">
                    <a href="${pdfPath}" target="_blank">
                    <h4><i class="fa fa-file-o" aria-hidden="true"></i> View</h4></a>
                  </div>
                </div>
                <hr>
                
`;
  });
  
  // Cerrar estructura
  codigo += `              </div>
              <div class="panel-footer">
                <a href="${urlRegresar}">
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
`;
  
  return { codigo, nombreArchivo };
}
