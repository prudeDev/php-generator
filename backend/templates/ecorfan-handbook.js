/**
 * Template específico para ECORFAN Handbooks.
 * Genera código PHP según el formato requerido por ECORFAN.
 */

/**
 * Genera el código PHP para un Handbook de ECORFAN.
 * @param {Object} datos - Datos del handbook
 * @returns {Object} { codigo, nombreArchivo }
 */
export function generarEcorfanHandbook(datos) {
  const handbook = datos.handbook || {};
  
  const tituloHandbook = handbook.titulo_handbook || '';
  const numeroTomo = handbook.numero_tomo || '1';
  const nombreBaseArchivos = handbook.nombre_base_archivos || '';
  const articulos = handbook.articulos || [];
  const incluirCrossmarkGlobal = handbook.incluirCrossmarkPlumX || false;
  
  console.log(`DEBUG: incluirCrossmarkPlumX = ${incluirCrossmarkGlobal} (tipo: ${typeof incluirCrossmarkGlobal})`);
  
  // Generar nombre de archivo
  const tituloSanitizado = tituloHandbook.replace(/\s/g, '_').replace(/,/g, '').substring(0, 50);
  const nombreArchivo = `Handbook_${tituloSanitizado}_T${numeroTomo}.php`;
  
  // Iniciar código PHP
  let codigo = `<?php
    include('header.php');
?>
`;
  
  // Agregar título del handbook
  codigo += `<div class = "parrafoX">
      <center>
         <b>Handbooks</b> | <b>${tituloHandbook}</b> <br/> Tomo ${numeroTomo}
      </center>
</div>

    <div class = "parrafoX" style="margin: 4em;">
    \t
`;
  
  // Generar cada artículo
  articulos.forEach((articulo, idx) => {
    const tituloArticulo = articulo.titulo || '';
    const autores = articulo.autores || '';
    const incluirCrossmark = incluirCrossmarkGlobal;
    
    // Generar ruta del PDF
    const pdfPath = `/handbooks/${nombreBaseArchivos}/${nombreBaseArchivos}_${idx + 1}.pdf`;
    
    codigo += `\t\t    <table style="border-collapse: collapse; border: none; width: 100%; table-layout: fixed;">
                <tr style="border: none;">
                    <td style="border: none; width: 40%;">
                        <strong>${tituloArticulo}</strong> <br>
                        ${autores}
                    </td>
                    <td style="border: none; padding: 10px; width: 5%;">
                        <a href="${pdfPath}" target="_blank">
                            <img src="images/pdf.png" height="50">
                        </a>
                    </td>
`;
    
    // Agregar enlaces adicionales si está marcado
    if (incluirCrossmark) {
      codigo += `                    <td style="border: none; padding: 10px; text-align: center; width: 4%;">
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
`;
    } else {
      codigo += `                    <!-- <td style="border: none; padding: 10px; text-align: center; width: 4%;">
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
`;
    }
    
    codigo += `                </tr>
            </table>  
\t\t\t<hr align = center size="1" width=750 color=#C5C1C1 noshade/><p>&nbsp;</p>

`;
  });
  
  // Agregar pie de página
  codigo += `\t\t
\t\t<p>
\t\t\t<p><a href="handbooks.php"><strong>Regresar</strong></a></p>
\t\t</p>
    \t\t
    </div>
        
<br/><br/><br/>
<?php
include('cintilloHandbooks.php');
?>
`;
  
  return { codigo, nombreArchivo };
}
