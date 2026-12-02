/**
 * Módulo de generación de código PHP para revistas académicas.
 * Genera archivos PHP con estructura HTML para publicación de artículos.
 */

import { obtenerTemplate } from './templates.js';
import { generarEcorfanHandbook } from './templates/ecorfan-handbook.js';
import { generarEcorfanJournalGeneral } from './templates/ecorfan-journal-general.js';
import { generarEcorfanJournalAfiliaciones } from './templates/ecorfan-journal-afiliaciones.js';
import { generarEcorfanSoloArticulos } from './templates/ecorfan-solo-articulos.js';
import { generarRinoe } from './templates/rinoe.js';
import { generarRinoeBooklet } from './templates/rinoe-booklet.js';
import { generarRinoeActas } from './templates/rinoe-actas.js';
import { generarRinoeSoloArticulos } from './templates/rinoe-solo-articulos.js';
import { generarMarvidBooklet } from './templates/marvid-booklet.js';

/**
 * Sanitiza un texto para usarlo como nombre de archivo.
 * @param {string} texto - Texto a sanitizar
 * @returns {string} Texto sanitizado
 */
export function sanitizarNombreArchivo(texto) {
  return texto
    .replace(/[^\w\s-]/g, '')
    .replace(/\s+/g, '_')
    .trim();
}

/**
 * Escapa caracteres especiales para HTML.
 * @param {string} texto - Texto a escapar
 * @returns {string} Texto escapado
 */
export function escaparHtml(texto) {
  return texto
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

/**
 * Genera el nombre del archivo PDF para un artículo.
 * @param {string} nombreBase - Nombre base del PDF
 * @param {number} numero - Número del artículo
 * @returns {string} Nombre del PDF
 */
export function generarNombrePdf(nombreBase, numero) {
  return `${nombreBase}-${numero.toString().padStart(2, '0')}.pdf`;
}

/**
 * Función principal que genera el código PHP completo.
 * @param {Object} datos - Datos para la generación
 * @returns {Object} { codigo, nombreArchivo }
 */
export function generarPhp(datos) {
  // Validar datos requeridos
  if (!datos.editorial) {
    throw new Error("Falta el campo 'editorial'");
  }
  
  const editorial = datos.editorial;
  const tipoPublicacion = datos.tipoPublicacion || '';
  
  console.log(`DEBUG generador.js: editorial=${editorial}, tipoPublicacion='${tipoPublicacion}'`);
  
  // Si es ECORFAN Handbook
  if (editorial === 'ECORFAN' && tipoPublicacion === 'HANDBOOKS') {
    if (!datos.handbook) {
      throw new Error("Falta el campo 'handbook' para Handbooks");
    }
    return generarEcorfanHandbook(datos);
  }
  
  // Si es ECORFAN Journal General
  if (editorial === 'ECORFAN' && tipoPublicacion === 'JOURNAL_GENERAL') {
    if (!datos.revista || !datos.articulos) {
      throw new Error("Faltan los campos 'revista' o 'articulos' para Journal General");
    }
    return generarEcorfanJournalGeneral(datos);
  }
  
  // Si es ECORFAN Journal Afiliaciones
  if (editorial === 'ECORFAN' && tipoPublicacion === 'JOURNAL_AFILIACIONES') {
    if (!datos.revista || !datos.articulos) {
      throw new Error("Faltan los campos 'revista' o 'articulos' para Journal Afiliaciones");
    }
    return generarEcorfanJournalAfiliaciones(datos);
  }
  
  // Si es ECORFAN Solo Artículos
  if (editorial === 'ECORFAN' && tipoPublicacion === 'SOLO_ARTICULOS') {
    if (!datos.soloArticulos || !datos.articulos) {
      throw new Error("Faltan los campos 'soloArticulos' o 'articulos' para Solo Artículos");
    }
    return generarEcorfanSoloArticulos(datos);
  }
  
  // Si es RINOE
  if (editorial === 'RINOE') {
    // Si es BOOKLET
    if (tipoPublicacion === 'BOOKLET') {
      if (!datos.booklet) {
        throw new Error("Falta el campo 'booklet' para Booklet");
      }
      return generarRinoeBooklet(datos);
    }

    // Si es ACTAS
    if (tipoPublicacion === 'ACTAS') {
      if (!datos.actas) {
        throw new Error("Falta el campo 'actas' para Actas");
      }
      return generarRinoeActas(datos);
    }

    // Si es SOLO ARTÍCULOS
    if (tipoPublicacion === 'SOLO_ARTICULOS') {
      if (!datos.soloArticulos || !datos.articulos) {
        throw new Error("Faltan los campos 'soloArticulos' o 'articulos' para Solo Artículos");
      }
      return generarRinoeSoloArticulos(datos);
    }

    // Si es JOURNAL o no tiene tipo
    if (!datos.revista || !datos.articulos) {
      throw new Error("Faltan los campos 'revista' o 'articulos' para RINOE Journal");
    }
    return generarRinoe(datos);
  }
  
  // Si es MARVID
  if (editorial === 'MARVID') {
    // Si es BOOKLET
    if (tipoPublicacion === 'BOOKLET') {
      if (!datos.booklet) {
        throw new Error("Falta el campo 'booklet' para Booklet");
      }
      return generarMarvidBooklet(datos);
    }
    
    throw new Error("Tipo de publicación no soportado para MARVID");
  }
  
  throw new Error(`Tipo de publicación '${tipoPublicacion}' no soportado para editorial '${editorial}'`);
}
