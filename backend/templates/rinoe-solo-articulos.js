/**
 * Template específico para generar solo código de artículos de RINOE.
 * Usa los mismos datos que ECORFAN Solo Artículos; solo cambia el formato HTML
 * (estructura Bootstrap de RINOE).
 */

/**
 * Genera solo el código HTML de los artículos para RINOE.
 * @param {Object} datos - Datos de los artículos
 * @returns {Object} { codigo, nombreArchivo }
 */
export function generarRinoeSoloArticulos(datos) {
  const soloArticulos = datos.soloArticulos || {};
  const articulos = datos.articulos || [];

  const nombreBasePdf = soloArticulos.nombre_base_pdf || '';
  const rutaBase = soloArticulos.ruta_base || '';
  const numeroInicial = soloArticulos.numero_inicial || 1;
  const incluirCrossmark = soloArticulos.incluirCrossmarkPlumX || false;

  // Generar nombre de archivo
  const nombreArchivo = `articulos_${nombreBasePdf}.txt`;

  // Envuelve el enlace en comentario HTML si no está habilitado
  const enlace = (bloque) => (incluirCrossmark ? bloque : `<!-- ${bloque} -->`);

  let codigo = '';

  // Generar cada artículo empezando desde numeroInicial
  let idx = parseInt(numeroInicial);
  articulos.forEach(articulo => {
    const tituloArticulo = articulo.titulo || '';
    const autores = articulo.autores || '';
    const instituciones = articulo.instituciones || [];

    // Generar nombre del PDF usando el índice actual
    const pdfPath = `${rutaBase}${nombreBasePdf}_${idx}.pdf`;

    codigo += `<div class="row">
                  <div class="col-lg-8">
                    ${tituloArticulo}
                    <i>${autores}</i><br>
`;

    // Agregar instituciones
    instituciones.forEach(institucion => {
      codigo += `                    <i>${institucion}</i><br>
`;
    });

    codigo += `                  </div>
                  <div class="col-lg-4 text-center"
                       style="display: flex; align-items: center; justify-content: space-around;">
                    <!-- PDF -->
                    <a href="${pdfPath}" target="_blank">
                      <h4 style="margin: 0;">
                        <i class="fa fa-file-o" aria-hidden="true"></i> View
                      </h4>
                    </a>
                    <!-- Facebook -->
                    ${enlace(`<a href="https://www.facebook.com/share/p/1CSo72Guw8/" target="_blank">
                      <img src="/assets/images/facebook.png" height="32" alt="Facebook">
                    </a>`)}
                    <!-- X -->
                    ${enlace(`<a href="https://x.com/RINOE_Mexico/status/2115540180123709607?a=9zZ_Q5a6gFxeWB2kp0M&amp;s=20" target="_blank">
                      <img src="/assets/images/twitter.png" height="32" alt="X">
                    </a>`)}
                    <!-- Crossmark -->
                    ${enlace(`<a href="https://crossmark.crossref.org/dialog/?doi=10.35429/JURRE.2026.10.16.1.1.10&amp;domain=pdf&amp;date_stamp=2026-12-30" target="_blank">
                      <img src="/assets/images/CROSSMARK_Color_square.png" height="40" alt="Crossmark">
                    </a>`)}
                    <!-- PlumX -->
                    ${enlace(`<a href="https://plu.mx/plum/a/?doi=10.35429/JURRE.2026.10.16.1.1.10"
                       class="plumx-plum-print-popup"
                       data-popup="right"></a>`)}
                  </div>
                </div>
                <hr>
`;

    idx++;
  });

  return { codigo, nombreArchivo };
}
