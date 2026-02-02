/**
 * Configuración de plantillas para cada editorial.
 * Cada editorial tiene su propia estructura y estilos.
 */

export const TEMPLATES = {
  ECORFAN: {
    colores: {
      primario: '#3B82F6',
      secundario: '#06B6D4',
      texto: '#1F2937'
    },
    nombre: 'ECORFAN',
    logo_url: 'https://ecorfan.org/img/logo.png',
    redes_sociales: {
      facebook: 'https://facebook.com/ecorfan',
      twitter: 'https://twitter.com/ecorfan',
      linkedin: 'https://linkedin.com/company/ecorfan'
    },
    sistemas_referencia: [
      { nombre: 'LATINDEX', url: 'https://latindex.org' },
      { nombre: 'Research Gate', url: 'https://researchgate.net' },
      { nombre: 'Google Scholar', url: 'https://scholar.google.com' }
    ]
  },
  RINOE: {
    colores: {
      primario: '#10B981',
      secundario: '#059669',
      texto: '#1F2937'
    },
    nombre: 'RINOE',
    logo_url: 'https://rinoe.org/img/logo.png',
    redes_sociales: {
      facebook: 'https://facebook.com/rinoe',
      twitter: 'https://twitter.com/rinoe',
      linkedin: 'https://linkedin.com/company/rinoe'
    },
    sistemas_referencia: [
      { nombre: 'LATINDEX', url: 'https://latindex.org' },
      { nombre: 'Research Gate', url: 'https://researchgate.net' },
      { nombre: 'Google Scholar', url: 'https://scholar.google.com' }
    ]
  },
  PIREQA: {
    colores: {
      primario: '#8B5CF6',
      secundario: '#7C3AED',
      texto: '#1F2937'
    },
    nombre: 'PIREQA',
    logo_url: 'https://pireqa.org/img/logo.png',
    redes_sociales: {
      facebook: 'https://facebook.com/pireqa',
      twitter: 'https://twitter.com/pireqa',
      linkedin: 'https://linkedin.com/company/pireqa'
    },
    sistemas_referencia: [
      { nombre: 'LATINDEX', url: 'https://latindex.org' },
      { nombre: 'Research Gate', url: 'https://researchgate.net' },
      { nombre: 'Google Scholar', url: 'https://scholar.google.com' }
    ]
  },
  MARVID: {
    colores: {
      primario: '#F97316',
      secundario: '#F59E0B',
      texto: '#1F2937'
    },
    nombre: 'MARVID',
    logo_url: 'https://marvid.org/img/logo.png',
    redes_sociales: {
      facebook: 'https://facebook.com/marvid',
      twitter: 'https://twitter.com/marvid',
      linkedin: 'https://linkedin.com/company/marvid'
    },
    sistemas_referencia: [
      { nombre: 'LATINDEX', url: 'https://latindex.org' },
      { nombre: 'Research Gate', url: 'https://researchgate.net' },
      { nombre: 'Google Scholar', url: 'https://scholar.google.com' }
    ]
  }
};

/**
 * Obtiene la plantilla para una editorial específica.
 * @param {string} editorial - Nombre de la editorial
 * @returns {Object} Configuración de la plantilla
 * @throws {Error} Si la editorial no existe
 */
export function obtenerTemplate(editorial) {
  const editorialUpper = editorial.toUpperCase();
  if (!TEMPLATES[editorialUpper]) {
    const disponibles = Object.keys(TEMPLATES).join(', ');
    throw new Error(`Editorial '${editorial}' no existe. Editoriales disponibles: ${disponibles}`);
  }
  return TEMPLATES[editorialUpper];
}

/**
 * Lista todas las editoriales disponibles.
 * @returns {Array<string>} Lista de nombres de editoriales
 */
export function listarEditoriales() {
  return Object.keys(TEMPLATES);
}
