import React, { useState } from 'react';
import { FaBook, FaArrowLeft, FaCheckCircle } from 'react-icons/fa';

import SelectEditorial from './components/SelectEditorial';
import SelectTipoPublicacion from './components/SelectTipoPublicacion';
import FormRevista from './components/FormRevista';
import FormArticulos from './components/FormArticulos';
import FormHandbook from './components/FormHandbook';
import FormBooklet from './components/FormBooklet';
import FormSoloArticulos from './components/FormSoloArticulos';
import VistaPrevia from './components/VistaPrevia';
import { generarArchivoPHP } from './services/api';

const PASOS = {
  EDITORIAL: 1,
  TIPO_PUBLICACION: 2,
  REVISTA: 3,
  ARTICULOS: 4,
  VISTA_PREVIA: 5
};

function App() {
  const [pasoActual, setPasoActual] = useState(PASOS.EDITORIAL);
  const [editorial, setEditorial] = useState('');
  const [tipoPublicacion, setTipoPublicacion] = useState('');
  const [revista, setRevista] = useState({
    nombre: '',
    volumen: '',
    numero: '',
    año: new Date().getFullYear(),
    fecha: 'January-December',
    ruta_base: '',
    url_regresar: '',
    nombre_base_pdf: '',
    incluirCrossmarkPlumX: true
  });
  const [handbook, setHandbook] = useState({
    titulo_handbook: '',
    numero_tomo: '',
    nombre_base_archivos: '',
    articulos: [],
    incluirCrossmarkPlumX: false
  });
  const [booklet, setBooklet] = useState({
    titulo_booklet: '',
    ruta_base: '',
    url_regresar: 'booklets',  // Valor por defecto sin /
    areas: []
  });
  const [soloArticulos, setSoloArticulos] = useState({
    nombre_base_pdf: '',
    ruta_base: '',
    numero_inicial: 1,  // Valor por defecto
    incluirCrossmarkPlumX: true  // Checkbox consolidado
  });
  const [articulos, setArticulos] = useState([]);
  const [codigoPhp, setCodigoPhp] = useState('');
  const [nombreArchivo, setNombreArchivo] = useState('');
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState('');
  
  const handleSelectEditorial = (editorialSeleccionada) => {
    setEditorial(editorialSeleccionada);
  };
  
  const handleConfirmarEditorial = () => {
    if (editorial) {
      // Si es ECORFAN, RINOE o MARVID, ir al paso de tipo de publicación
      if (editorial === 'ECORFAN' || editorial === 'RINOE' || editorial === 'MARVID') {
        setPasoActual(PASOS.TIPO_PUBLICACION);
      } else {
        // Para otras editoriales, ir directo a revista
        setPasoActual(PASOS.REVISTA);
      }
    }
  };
  
  const handleSelectTipoPublicacion = (tipo) => {
    setTipoPublicacion(tipo);
  };
  
  const handleConfirmarTipoPublicacion = () => {
    if (tipoPublicacion) {
      // Si es SOLO_ARTICULOS, ir directo al formulario especial
      if (tipoPublicacion === 'SOLO_ARTICULOS') {
        setPasoActual(PASOS.REVISTA); // Usamos REVISTA para el formulario de solo artículos
      } else {
        setPasoActual(PASOS.REVISTA);
      }
    }
  };
  
  const handleContinuarRevista = () => {
    setPasoActual(PASOS.ARTICULOS);
  };
  
  const handleContinuarSoloArticulos = () => {
    setPasoActual(PASOS.ARTICULOS);
  };
  
  const handleContinuarArticulos = () => {
    setPasoActual(PASOS.VISTA_PREVIA);
  };
  
  const handleContinuarHandbook = () => {
    setPasoActual(PASOS.VISTA_PREVIA);
  };
  
  const handleContinuarBooklet = () => {
    setPasoActual(PASOS.VISTA_PREVIA);
  };
  
  const resetearFormularios = () => {
    // Resetear revista
    setRevista({
      nombre: '',
      volumen: '',
      numero: '',
      año: new Date().getFullYear(),
      fecha: 'January-December',
      ruta_base: '',
      url_regresar: '',
      nombre_base_pdf: '',
      incluirCrossmarkPlumX: true
    });
    
    // Resetear handbook
    setHandbook({
      titulo_handbook: '',
      numero_tomo: '',
      nombre_base_archivos: '',
      articulos: [],
      incluirCrossmarkPlumX: false
    });
    
    // Resetear booklet
    setBooklet({
      titulo_booklet: '',
      ruta_base: '',
      url_regresar: 'booklets',  // Valor por defecto
      areas: []
    });
    
    // Resetear soloArticulos
    setSoloArticulos({
      nombre_base_pdf: '',
      ruta_base: '',
      incluirCrossmark: false,
      incluirPlumX: false,
      incluirRedesSociales: false
    });
    
    // Resetear artículos
    setArticulos([]);
    
    // Resetear código generado
    setCodigoPhp('');
    setNombreArchivo('');
  };
  
  const handleGenerarArchivo = async () => {
    setCargando(true);
    setError('');
    
    try {
      // Construir datos según el tipo de publicación
      const datos = {
        editorial,
        tipoPublicacion
      };
      
      // Solo incluir los campos necesarios según el tipo
      if (tipoPublicacion === 'HANDBOOKS') {
        datos.handbook = handbook;
      } else if (tipoPublicacion === 'BOOKLET') {
        datos.booklet = booklet;
      } else if (tipoPublicacion === 'SOLO_ARTICULOS') {
        datos.soloArticulos = soloArticulos;
        datos.articulos = articulos;
      } else {
        datos.revista = revista;
        datos.articulos = articulos;
      }
      
      const response = await generarArchivoPHP(datos);
      
      if (response.success) {
        setCodigoPhp(response.content);
        setNombreArchivo(response.filename);
      } else {
        setError('Error al generar el archivo');
      }
    } catch (err) {
      setError(err.message || 'Error al conectar con el servidor');
      console.error('Error:', err);
    } finally {
      setCargando(false);
    }
  };
  
  const handleRegresar = () => {
    if (pasoActual > PASOS.EDITORIAL) {
      setPasoActual(pasoActual - 1);
    }
  };
  
  const handleNuevoArchivo = () => {
    // Resetear todos los formularios
    resetearFormularios();
    
    // Volver al inicio
    setPasoActual(PASOS.EDITORIAL);
    setEditorial('');
    setTipoPublicacion('');
  };
  
  
  const getPorcentajeProgreso = () => {
    // Para Handbooks: 4 pasos (Editorial, Tipo, Handbook, Vista Previa)
    // Para Journal ECORFAN: 5 pasos (Editorial, Tipo, Revista, Artículos, Vista Previa)
    // Para otras editoriales: 4 pasos (Editorial, Revista, Artículos, Vista Previa)
    let totalPasos = 3;
    if (editorial === 'ECORFAN') {
      totalPasos = tipoPublicacion === 'HANDBOOKS' ? 3 : 4;
    }
    return ((pasoActual - 1) / totalPasos) * 100;
  };
  
  const getNombrePaso = () => {
    switch (pasoActual) {
      case PASOS.EDITORIAL: return 'Seleccionar Editorial';
      case PASOS.TIPO_PUBLICACION: return 'Tipo de Publicación';
      case PASOS.REVISTA: return 'Información de la Revista';
      case PASOS.ARTICULOS: return 'Agregar Artículos';
      case PASOS.VISTA_PREVIA: return 'Vista Previa y Descarga';
      default: return '';
    }
  };
  
  const getTotalPasos = () => {
    if (editorial === 'ECORFAN') {
      return tipoPublicacion === 'HANDBOOKS' ? 4 : 5;
    }
    return 4;
  };
  
  return (
    <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center space-x-3 mb-4">
            <FaBook className="text-white" size={48} />
            <h1 className="text-4xl md:text-5xl font-extrabold text-white drop-shadow-lg">
              Generador de Archivos PHP
            </h1>
          </div>
        </div>
        
        {/* Barra de progreso */}
        <div className="glass rounded-xl p-6 mb-6">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm font-semibold text-gray-700">
              Paso {pasoActual} de {getTotalPasos()}: {getNombrePaso()}
            </span>
            <span className="text-sm font-semibold text-gray-700">
              {Math.round(getPorcentajeProgreso())}%
            </span>
          </div>
          
          <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
            <div
              className="progress-bar bg-gradient-to-r from-blue-500 to-cyan-500 h-full rounded-full"
              style={{ width: `${getPorcentajeProgreso()}%` }}
            ></div>
          </div>
          
          {/* Indicadores de pasos */}
          <div className="flex justify-between mt-4">
            {Array.from({ length: getTotalPasos() }, (_, i) => i + 1).map((paso) => {
              let nombrePaso = '';
              if (editorial === 'ECORFAN') {
                if (tipoPublicacion === 'HANDBOOKS') {
                  if (paso === 1) nombrePaso = 'Editorial';
                  else if (paso === 2) nombrePaso = 'Tipo';
                  else if (paso === 3) nombrePaso = 'Handbook';
                  else if (paso === 4) nombrePaso = 'Generar';
                } else {
                  if (paso === 1) nombrePaso = 'Editorial';
                  else if (paso === 2) nombrePaso = 'Tipo';
                  else if (paso === 3) nombrePaso = 'Revista';
                  else if (paso === 4) nombrePaso = 'Artículos';
                  else if (paso === 5) nombrePaso = 'Generar';
                }
              } else {
                if (paso === 1) nombrePaso = 'Editorial';
                else if (paso === 2) nombrePaso = 'Revista';
                else if (paso === 3) nombrePaso = 'Artículos';
                else if (paso === 4) nombrePaso = 'Generar';
              }
              
              return (
                <div
                  key={paso}
                  className={`flex items-center space-x-2 ${
                    paso <= pasoActual ? 'text-blue-600' : 'text-gray-400'
                  }`}
                >
                  <div className={`
                    w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs
                    ${paso < pasoActual 
                      ? 'bg-green-500 text-white' 
                      : paso === pasoActual 
                        ? 'bg-blue-500 text-white' 
                        : 'bg-gray-300 text-gray-600'}
                  `}>
                    {paso < pasoActual ? <FaCheckCircle size={16} /> : paso}
                  </div>
                  <span className="hidden sm:block text-xs font-medium">
                    {nombrePaso}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
        
        {/* Botón de navegación */}
        {pasoActual > PASOS.EDITORIAL && !codigoPhp && (
          <div className="mb-4">
            <button
              onClick={handleRegresar}
              className="btn-hover bg-white text-gray-700 font-semibold py-3 px-6 rounded-lg flex items-center space-x-2 shadow-lg border-2 border-gray-300"
            >
              <FaArrowLeft />
              <span>Regresar</span>
            </button>
          </div>
        )}
        
        {/* Contenido principal */}
        <div className="glass rounded-xl p-6 md:p-8 mb-6">
          {error && (
            <div className="bg-red-50 border-l-4 border-red-500 p-4 mb-6 rounded">
              <p className="text-red-700 font-semibold">⚠️ Error</p>
              <p className="text-red-600 text-sm">{error}</p>
            </div>
          )}
          
          {pasoActual === PASOS.EDITORIAL && (
            <SelectEditorial
              editorialSeleccionada={editorial}
              onSelectEditorial={handleSelectEditorial}
              onConfirmarEditorial={handleConfirmarEditorial}
            />
          )}
          
          {pasoActual === PASOS.TIPO_PUBLICACION && (
            <SelectTipoPublicacion
              tipoSeleccionado={tipoPublicacion}
              onSelectTipo={handleSelectTipoPublicacion}
              onConfirmarTipo={handleConfirmarTipoPublicacion}
              editorial={editorial}
            />
          )}
          
          {pasoActual === PASOS.REVISTA && tipoPublicacion === 'HANDBOOKS' && (
            <FormHandbook
              handbook={handbook}
              onChange={setHandbook}
              onSubmit={handleContinuarHandbook}
            />
          )}
          
          {pasoActual === PASOS.REVISTA && tipoPublicacion === 'BOOKLET' &&(
            <FormBooklet
              booklet={booklet}
              onChange={setBooklet}
              onSubmit={handleContinuarBooklet}
            />
          )}
          
          {pasoActual === PASOS.REVISTA && tipoPublicacion === 'SOLO_ARTICULOS' && (
            <FormSoloArticulos
              soloArticulos={soloArticulos}
              onChange={setSoloArticulos}
              onSubmit={handleContinuarSoloArticulos}
            />
          )}
          
          {pasoActual === PASOS.REVISTA && tipoPublicacion !== 'HANDBOOKS' && tipoPublicacion !== 'BOOKLET' && tipoPublicacion !== 'SOLO_ARTICULOS' && (
            <FormRevista
              revista={revista}
              onChange={setRevista}
              onSubmit={handleContinuarRevista}
              tipoPublicacion={tipoPublicacion}
              editorial={editorial}
            />
          )}
          
          {pasoActual === PASOS.ARTICULOS && (
            <FormArticulos
              articulos={articulos}
              onChange={setArticulos}
              onContinuar={handleContinuarArticulos}
              nombreBasePdf={tipoPublicacion === 'SOLO_ARTICULOS' ? soloArticulos.nombre_base_pdf : revista.nombre_base_pdf}
            />
          )}
          
          {pasoActual === PASOS.VISTA_PREVIA && (
            <VistaPrevia
              codigoPhp={codigoPhp}
              nombreArchivo={nombreArchivo}
              onGenerar={handleGenerarArchivo}
              cargando={cargando}
            />
          )}
        </div>
        
        {/* Botón de acción final */}
        {codigoPhp && (
          <div className="flex justify-center">
            <button
              onClick={handleNuevoArchivo}
              className="btn-hover bg-gradient-to-r from-green-500 to-emerald-500 text-white font-bold py-3 px-6 rounded-lg shadow-lg"
            >
              Generar Nuevo Archivo
            </button>
          </div>
        )}
        
        {/* Footer */}
        <div className="text-center mt-8 text-white opacity-80">
          <p className="text-sm">
            © {new Date().getFullYear()} Sistema Generador de Archivos PHP
          </p>
          <p className="text-xs mt-1">
          </p>
        </div>
      </div>
    </div>
  );
}

export default App;
