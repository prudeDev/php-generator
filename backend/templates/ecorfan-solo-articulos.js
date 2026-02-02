/**
 * Template específico para generar solo código de artículos de ECORFAN.
 * Genera únicamente el código HTML de los artículos sin la estructura completa del PHP.
 */

/**
 * Genera solo el código HTML de los artículos para ECORFAN.
 * @param {Object} datos - Datos de los artículos
 * @returns {Object} { codigo, nombreArchivo }
 */
export function generarEcorfanSoloArticulos(datos) {
  const soloArticulos = datos.soloArticulos || {};
  const articulos = datos.articulos || [];
  
  const nombreBasePdf = soloArticulos.nombre_base_pdf || '';
  const rutaBase = soloArticulos.ruta_base || '';
  const numeroInicial = soloArticulos.numero_inicial || 1;
  const incluirCrossmark = soloArticulos.incluirCrossmarkPlumX || false;
  
  // Generar nombre de archivo
  const nombreArchivo = `articulos_${nombreBasePdf}.txt`;
  
  // Iniciar código HTML
  let codigo = '';
  
  // Generar cada artículo empezando desde numeroInicial
  let idx = parseInt(numeroInicial);
  articulos.forEach(articulo => {
    const tituloArticulo = articulo.titulo || '';
    const autores = articulo.autores || '';
    const instituciones = articulo.instituciones || [];
    
    // Generar nombre del PDF usando el índice actual
    const pdfNombre = `${nombreBasePdf}_${idx}.pdf`;
    const pdfPath = `${rutaBase}${pdfNombre}`;
    
    codigo += `        <table style="border-collapse: collapse; border: none;">
            <tr style="border: none;">
                <td style="border: none;">
                    <p><strong>${tituloArticulo}</strong></p>
                    <p style='text-indent: 3em'>${autores} 
`;
    
    // Agregar instituciones
    instituciones.forEach(institucion => {
      codigo += `                        <br><i>${institucion}</i>
`;
    });
    
    codigo += `                        <p />
                        <center>
                </td>
                <td style="border: none; padding: 10px;">
                    <a href="${pdfPath}" target="_blank">
                        <img src="images/pdf.png" height="50"> </a>
                </td>
`;
    
    // Agregar redes sociales si está habilitado
    if (incluirCrossmark) {
      codigo += `                <td style="border: none; padding: 10px; text-align: center;">
                    <a href="https://www.facebook.com/share/p/1G8y169cmt/" target="_blank">
                        <img src="/images/facebook.png" height="25" style="padding: 0.2em;"> </a>
                    <a href="https://x.com/SocialEcorfan/status/1871643396768739378" target="_blank">
                        <img src="/images/twitter.png" height="15" style="padding: 0.2em;"> </a>
                </td>
`;
    } else {
      codigo += `                <!-- <td style="border: none; padding: 10px; text-align: center;">
                    <a href="https://www.facebook.com/share/p/1G8y169cmt/" target="_blank">
                        <img src="/images/facebook.png" height="25" style="padding: 0.2em;"> </a>
                    <a href="https://x.com/SocialEcorfan/status/1871643396768739378" target="_blank">
                        <img src="/images/twitter.png" height="15" style="padding: 0.2em;"> </a>
                </td> -->
`;
    }
    
    // Agregar Crossmark si está habilitado
    if (incluirCrossmark) {
      codigo += `                <td style="border: none; padding: 10px;">
                    <a href="https://crossmark.crossref.org/dialog/?doi=10.35429/JIT.2024.11.31.1.9&domain=pdf&date_stamp=2024-12-31" target="_blank">
                        <img src="/images/CROSSMARK_Color_square.png" height="50"> </a>
                </td>
`;
    } else {
      codigo += `                <!-- <td style="border: none; padding: 10px;">
                    <a href="https://crossmark.crossref.org/dialog/?doi=10.35429/JIT.2024.11.31.1.9&domain=pdf&date_stamp=2024-12-31" target="_blank">
                        <img src="/images/CROSSMARK_Color_square.png" height="50"> </a>
                </td> -->
`;
    }
    
    // Agregar PlumX si está habilitado
    if (incluirCrossmark) {
      codigo += `                <td style="border: none;">
                    <a href="https://plu.mx/plum/a/?doi=10.35429/JIT.2024.11.31.1.9" class="plumx-plum-print-popup" data-popup="right" height="50"></a>
                </td>
`;
    } else {
      codigo += `                <!-- <td style="border: none;">
                    <a href="https://plu.mx/plum/a/?doi=10.35429/JIT.2024.11.31.1.9" class="plumx-plum-print-popup" data-popup="right" height="50"></a>
                </td> -->
`;
    }
    
    codigo += `            </tr>
        </table>
        <hr align=center size="1" width=750 color=#C5C1C1 noshade />
        <p>&nbsp;</p>

`;
    
    idx++;
  });
  
  return { codigo, nombreArchivo };
}
