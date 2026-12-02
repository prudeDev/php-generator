/**
 * Template específico para RINOE Actas.
 * Genera dos archivos PHP: la página principal del acta y la página de artículos.
 */

/**
 * Convierte un título en nombre base (ej: "Economic Systems" -> "Economic_Systems").
 * @param {string} texto - Texto a convertir
 * @returns {string} Nombre base
 */
function generarNombreBase(texto) {
  return texto
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^\w\s-]/g, '')
    .trim()
    .replace(/\s+/g, '_');
}

/**
 * Genera la página principal del acta (portada, descarga y enlaces).
 * @param {string} titulo - Título del acta
 * @param {string} carpeta - Carpeta con los PDFs y la portada
 * @param {string} pdfIssue - Nombre del PDF de "Download Issue"
 * @param {string} nombreArticulos - Nombre del archivo PHP de artículos
 * @returns {string} Código PHP
 */
function generarPaginaPrincipal(titulo, carpeta, pdfIssue, nombreArticulos) {
  const rutaPdf = `${carpeta}/${pdfIssue}`;

  return `<?php
  include '../header.php';
?>
<div class="container">
    <div class="blog-header"></div>
    <div class="row">
        <div class="col-sm-10 col-sm-offset-1">
            <div class="row">
                <div class="col-md-12 justify">
                    <h2>${titulo}</h2><br>
                </div>
            </div>

             <div class="row">
                <div class="col-lg-4">
                    <div class="panel panel-default">
                        <div class="panel-body">
                            <a href="${rutaPdf}"
                                target="_blank"><img src="${carpeta}/Portada.jpg"
                                    width="100%"></a>
                        </div>
                    </div>
                </div>
                <div class="col-lg-8">
                    <div class="panel panel-default">

                        <div class="panel-body">
                            <a href="${rutaPdf}"
                                target="_blank">
                                <h4><i class="fa fa-download" aria-hidden="true"></i> Download Issue</h4>
                            </a>
                            <a href="${nombreArticulos}">
                                <h4><i class="fa fa-list" aria-hidden="true"></i> Articles</h4>
                            </a>
                            <!-- a href="editorial_board_industrial_organization2.php">
                                <h4><i class="fa fa-certificate" aria-hidden="true"></i> Scientific Objectives</h4>
                            </!-a>
                            <a href="scientific_objectives_economic_history.php">
                                <h4><i class="fa fa-certificate" aria-hidden="true"></i> Scope, Coverage and Audience</h4>
                            </a -->
                            <a href="editorial_board_economic_history.php">
                                <h4><i class="fa fa-certificate" aria-hidden="true"></i> Editorial Board</h4>
                            </a>
                            <a href="arbitration_committee_economic_history.php">
                                <h4><i class="fa fa-certificate" aria-hidden="true"></i> Arbitration Committee</h4>
                            </a>
                            <!-- a href="templates/14_Journal_Templete_Journal_Economic_History.docx" download="">
                                <h4><i class="fa fa-certificate" aria-hidden="true"></i> Assignment of Rights</h4>
                            </!-->
                            <!-- a href="assignment_of_rights_economic_history.php">
                                <h4><i class="fa fa-certificate" aria-hidden="true"></i> Declaration of Authorship</h4>
                            </!-->
                            <!-- a href="declaration_of_authorship.php">
                                <h4><i class="fa fa-certificate" aria-hidden="true"></i> Plagiarism Detection</h4>
                            </!-->
                            <!-- a href="plagiarism_detection.php">
                                <h4><i class="fa fa-certificate" aria-hidden="true"></i> Statement of peer review
                                    policies</h4>
                            </!-->
                            <!-- a href="arbitration_process.php">
                                <h4><i class="fa fa-certificate" aria-hidden="true"></i> Instructions for Scientific,
                                    Technological and Innovation Publication</h4>
                            </!-->
                            <!-- a href="instructions_for_scientific_economic_history.php">
                                <h4><i class="fa fa-certificate" aria-hidden="true"></i> Reservation to Editorial Policy
                                </h4>
                            </!-->
                            <!-- a href="reservation_to_editorial_policy_economic_history.php">
                                <h4><i class="fa fa-certificate" aria-hidden="true"></i> Statement of publication Ethics
                                </h4>
                            </!-->
                            <!-- a href="statement_of_publication_ethics_economic_history.php">
                                <h4><i class="fa fa-certificate" aria-hidden="true"></i> Indexation - Bases and
                                    Repositories</h4>
                            </!-->
                            <!-- a href="indexation.php">
                                <h4><i class="fa fa-certificate" aria-hidden="true"></i> Publishing Services</h4>
                            </!-->
                            <!-- a href="publishing_services.php">
                                <h4><i class="fa fa-certificate" aria-hidden="true"></i> Editorial Policy and Management
                                </h4>
                            </!-->
                            <!-- a href="../templates/English/14. RINOE Journal-Economic History.docx" download="">
                                <h4><i class="fa fa-list" aria-hidden="true"></i> Instructions for Authors</h4>
                            </a>
                            <a href="/formatos/FORMATO%20DE%20ORIGINALIDAD_INGLES.docx" target="_blank">
                                <h4><i class="fa fa-file-text-o" aria-hidden="true"></i> Originality Format</h4>
                            </a>
                            <a href="/formatos/FORMATO DE AUTORIZACIÓN_INGLES.docx" target="_blank">
                                <h4><i class="fa fa-file-text-o" aria-hidden="true"></i> Authorization Format</h4>
                            </a>
                            <a href="../contact/">
                                <h4><i class="fa fa-certificate" aria-hidden="true"></i> Contact</h4>
                            </a>
                            <a href="../contact/">
                                <h4><i class="fa fa-certificate" aria-hidden="true"></i> Article submissions</h4>
                            </a -->
                        </div>

                        <div class="panel-footer">
                            <a href="/actas">
                                <h4><i class="fa fa-arrow-circle-left" aria-hidden="true"></i> Back to Actas</h4>
                            </a>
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
}

/**
 * Genera los enlaces de redes sociales (Facebook, X y PlumX) de un artículo.
 * @param {Object} articulo - Datos del artículo
 * @returns {string} Código HTML
 */
function generarRedesSociales(articulo) {
  let codigo = '';

  if (articulo.url_facebook) {
    codigo += `
                  <!-- Facebook -->
                  <a
                    href="${articulo.url_facebook}"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <img
                      src="/assets/images/facebook.png"
                      height="32"
                      alt="Facebook"
                    >
                  </a>
`;
  }

  if (articulo.url_x) {
    codigo += `
                  <!-- X -->
                  <a
                    href="${articulo.url_x}"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <img
                      src="/assets/images/twitter.png"
                      height="32"
                      alt="X"
                    >
                  </a>
`;
  }

  if (articulo.doi) {
    codigo += `
                  <!-- PlumX -->
                  <a
                    href="https://plu.mx/plum/a/?doi=${articulo.doi}"
                    class="plumx-plum-print-popup"
                    data-popup="right"
                  ></a>
`;
  }

  return codigo;
}

/**
 * Genera la página de artículos del acta.
 * @param {string} titulo - Título del acta
 * @param {string} carpeta - Carpeta con los PDFs
 * @param {Array} articulos - Artículos del acta
 * @param {string} nombrePrincipal - Nombre del archivo PHP principal (para regresar)
 * @returns {string} Código PHP
 */
function generarPaginaArticulos(titulo, carpeta, articulos, nombrePrincipal) {
  let codigo = `<?php
  include '../header.php';
?>

<div class="container">
  <div class="blog-header"></div>

  <div class="row">
    <div class="col-sm-10 col-sm-offset-1">

      <div class="row">
        <div class="col-md-12 justify">
          <h2>${titulo}</h2><br>
        </div>
      </div>

      <div class="row">
        <div class="col-lg-12">
          <div class="panel panel-default">

            <div class="panel-body">
`;

  articulos.forEach((articulo, idx) => {
    const pdfPath = `${carpeta}/${carpeta}_${idx + 1}.pdf`;

    codigo += `              <div class="row">

                <div class="col-lg-8">
                  <strong>
                    ${articulo.titulo || ''}
                  </strong><br>

                  <i>
                    ${articulo.autores || ''}
                  </i>
                </div>

                <div
                  class="col-lg-4 text-center"
                  style="display: flex; align-items: center; justify-content: space-around;"
                >

                  <!-- PDF original -->
                  <a
                    href="${pdfPath}"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <h4 style="margin: 0;">
                      <i class="fa fa-file-o" aria-hidden="true"></i>
                      View
                    </h4>
                  </a>
${articulo.redes_sociales ? generarRedesSociales(articulo) : ''}
                </div>
              </div>

              <hr>
`;
  });

  codigo += `            </div>

            <div class="panel-footer">
              <a href="${nombrePrincipal}">
                <h4>
                  <i
                    class="fa fa-arrow-circle-left"
                    aria-hidden="true"
                  ></i>
                  Back to actas
                </h4>
              </a>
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

  return codigo;
}

/**
 * Genera los archivos PHP de un Acta de RINOE.
 * @param {Object} datos - Datos del acta
 * @returns {Object} { codigo, nombreArchivo, archivos }
 */
export function generarRinoeActas(datos) {
  const acta = datos.actas || {};

  const titulo = acta.titulo || '';
  const nombreBase = generarNombreBase(titulo || 'Acta');
  const carpeta = `RINOE-${nombreBase}`;
  const pdfIssue = acta.pdf_issue || 'Pagina legal.pdf';
  const articulos = acta.articulos || [];

  const nombrePrincipal = `${nombreBase}.php`;
  const nombreArticulos = `${nombreBase}_articles.php`;

  const archivos = [
    { nombreArchivo: nombrePrincipal, codigo: generarPaginaPrincipal(titulo, carpeta, pdfIssue, nombreArticulos) },
    { nombreArchivo: nombreArticulos, codigo: generarPaginaArticulos(titulo, carpeta, articulos, nombrePrincipal) }
  ];

  // codigo/nombreArchivo apuntan al archivo principal para mantener compatibilidad
  return { codigo: archivos[0].codigo, nombreArchivo: nombrePrincipal, archivos };
}
