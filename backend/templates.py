"""
Plantillas HTML/PHP para cada editorial.
Cada editorial tiene su propia estructura y estilos.
"""

TEMPLATES = {
    'ECORFAN': {
        'colores': {
            'primario': '#3B82F6',
            'secundario': '#06B6D4',
            'texto': '#1F2937'
        },
        'nombre': 'ECORFAN',
        'logo_url': 'https://ecorfan.org/img/logo.png',
        'redes_sociales': {
            'facebook': 'https://facebook.com/ecorfan',
            'twitter': 'https://twitter.com/ecorfan',
            'linkedin': 'https://linkedin.com/company/ecorfan'
        },
        'sistemas_referencia': [
            {'nombre': 'LATINDEX', 'url': 'https://latindex.org'},
            {'nombre': 'Research Gate', 'url': 'https://researchgate.net'},
            {'nombre': 'Google Scholar', 'url': 'https://scholar.google.com'}
        ]
    },
    'RINOE': {
        'colores': {
            'primario': '#10B981',
            'secundario': '#059669',
            'texto': '#1F2937'
        },
        'nombre': 'RINOE',
        'logo_url': 'https://rinoe.org/img/logo.png',
        'redes_sociales': {
            'facebook': 'https://facebook.com/rinoe',
            'twitter': 'https://twitter.com/rinoe',
            'linkedin': 'https://linkedin.com/company/rinoe'
        },
        'sistemas_referencia': [
            {'nombre': 'LATINDEX', 'url': 'https://latindex.org'},
            {'nombre': 'Research Gate', 'url': 'https://researchgate.net'},
            {'nombre': 'Google Scholar', 'url': 'https://scholar.google.com'}
        ]
    },
    'PIREQA': {
        'colores': {
            'primario': '#8B5CF6',
            'secundario': '#7C3AED',
            'texto': '#1F2937'
        },
        'nombre': 'PIREQA',
        'logo_url': 'https://pireqa.org/img/logo.png',
        'redes_sociales': {
            'facebook': 'https://facebook.com/pireqa',
            'twitter': 'https://twitter.com/pireqa',
            'linkedin': 'https://linkedin.com/company/pireqa'
        },
        'sistemas_referencia': [
            {'nombre': 'LATINDEX', 'url': 'https://latindex.org'},
            {'nombre': 'Research Gate', 'url': 'https://researchgate.net'},
            {'nombre': 'Google Scholar', 'url': 'https://scholar.google.com'}
        ]
    },
    'MAVERIK': {
        'colores': {
            'primario': '#F97316',
            'secundario': '#F59E0B',
            'texto': '#1F2937'
        },
        'nombre': 'MAVERIK',
        'logo_url': 'https://maverik.org/img/logo.png',
        'redes_sociales': {
            'facebook': 'https://facebook.com/maverik',
            'twitter': 'https://twitter.com/maverik',
            'linkedin': 'https://linkedin.com/company/maverik'
        },
        'sistemas_referencia': [
            {'nombre': 'LATINDEX', 'url': 'https://latindex.org'},
            {'nombre': 'Research Gate', 'url': 'https://researchgate.net'},
            {'nombre': 'Google Scholar', 'url': 'https://scholar.google.com'}
        ]
    }
}

def obtener_template(editorial: str) -> dict:
    """
    Obtiene la plantilla para una editorial específica.
    
    Args:
        editorial: Nombre de la editorial (ECORFAN, RINOE, PIREQA, MAVERIK)
        
    Returns:
        Diccionario con la configuración de la plantilla
        
    Raises:
        ValueError: Si la editorial no existe
    """
    editorial = editorial.upper()
    if editorial not in TEMPLATES:
        raise ValueError(f"Editorial '{editorial}' no existe. Editoriales disponibles: {', '.join(TEMPLATES.keys())}")
    
    return TEMPLATES[editorial]

def listar_editoriales() -> list:
    """
    Retorna la lista de editoriales disponibles.
    
    Returns:
        Lista de nombres de editoriales
    """
    return list(TEMPLATES.keys())
