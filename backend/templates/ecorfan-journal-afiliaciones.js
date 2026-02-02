/**
 * Template específico para ECORFAN Journal Afiliaciones.
 * Genera código PHP según el formato requerido por ECORFAN para revistas con afiliación por país.
 */

/**
 * Genera el código PHP para un Journal de Afiliaciones de ECORFAN.
 * @param {Object} datos - Datos de la revista y artículos
 * @returns {Object} { codigo, nombreArchivo }
 */
export function generarEcorfanJournalAfiliaciones(datos) {
  const revista = datos.revista || {};
  const articulos = datos.articulos || [];
  
  const nombrePais = revista.nombre || '';
  const volumen = revista.volumen || '';
  const numero = revista.numero || '';
  const año = revista.año || '';
  const fecha = revista.fecha || 'January-December';
  const rutaBase = revista.ruta_base || '';
  const urlRegresar = revista.url_regresar || '';
  const nombreBasePdf = revista.nombre_base_pdf || '';
  const incluirCrossmark = revista.incluirCrossmarkPlumX !== undefined ? revista.incluirCrossmarkPlumX : true;
  
  console.log(`DEBUG Journal Afiliaciones: incluirCrossmarkPlumX = ${incluirCrossmark} (tipo: ${typeof incluirCrossmark})`);
  
  // Generar nombre de archivo
  const nombreSanitizado = nombrePais.replace(/\s/g, '_').replace(/,/g, '').substring(0, 50);
  const nombreArchivo = `ECORFAN_Journal_${nombreSanitizado}_V${volumen}_N${numero}.php`;
  
  // Iniciar código PHP
  let codigo = `<?php
include('header.php');
?>
`;
  
  // Agregar inicio con título de revista
  codigo += `<div class="inicio" lang="es">
    <br><br>
    <b>ECORFAN Journal - ${nombrePais}</b><br />
    Volumen ${volumen} N&uacute;mero ${numero} - ${fecha} ${año}

    <div class="parrafo" style="margin: 4em; text-align: justify !important; width: 80% !important;">

`;
  
  // Generar cada artículo
  articulos.forEach((articulo, idx) => {
    const tituloArticulo = articulo.titulo || '';
    const autores = articulo.autores || '';
    const instituciones = articulo.instituciones || [];
    
    // Tomar solo la primera institución
    const institucion = instituciones[0] || '';
    
    // Generar ruta del PDF
    const pdfPath = `${rutaBase}${nombreBasePdf}_${idx + 1}.pdf`;
    
    codigo += `        <table style="border-collapse: collapse; border: none;">
            <tr style="border: none;">
                <td style="border: none;">
                    <p><strong>${tituloArticulo}</strong></p>
                    <p style='text-indent: 3em'>${autores}
                        <br><i>${institucion}</i>
                        <p />
                        <center>
                </td>
                <td style="border: none; padding: 10px;">
                    <a href="${pdfPath}" target="_blank">
                        <img src="images/pdf.png" height="50"> </a>
                </td>
`;
    
    // Agregar enlaces de redes sociales y Crossmark según el checkbox
    if (incluirCrossmark) {
      codigo += `                <td style="border: none; padding: 10px; text-align: center;">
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
`;
    } else {
      codigo += `                <!-- <td style="border: none; padding: 10px; text-align: center;">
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
`;
    }
    
    codigo += `            </tr>
        </table>
        <hr align=center size="1" width=750 color=#C5C1C1 noshade />
        <p>&nbsp;</p>

`;
  });
  
  // Agregar pie de página
  codigo += `        <p>
        <p><a href="${urlRegresar}"><strong>Regresar</strong></a></p>
        </p>

    </div>

</div>

<br /><br /><br />
<?php
include('cintillo_tecnologias_informacion.php');
?>
`;
  
  return { codigo, nombreArchivo };
}
