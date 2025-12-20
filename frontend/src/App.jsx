import React, { useState } from 'react';
import { FaBook, FaArrowLeft, FaCheckCircle } from 'react-icons/fa';

import SelectEditorial from './components/SelectEditorial';
import FormRevista from './components/FormRevista';
import FormArticulos from './components/FormArticulos';
import VistaPrevia from './components/VistaPrevia';
import { generarArchivoPHP } from './services/api';

const PASOS = {
  EDITORIAL: 1,
  REVISTA: 2,
  ARTICULOS: 3,
  VISTA_PREVIA: 4
};

function App() {
  const [pasoActual, setPasoActual] = useState(PASOS.EDITORIAL);
  const [editorial, setEditorial] = useState('');
  const [revista, setRevista] = useState({
    nombre: '',
    volumen: '',
    numero: '',
    año: new Date().getFullYear(),
    fecha: 'January-December',
    ruta_base: '',
    url_regresar: '',
    nombre_base_pdf: ''
  });
  const [articulos, setArticulos] = useState([]);
  const [codigoPhp, setCodigoPhp] = useState('');
  const [nombreArchivo, setNombreArchivo] = useState('');
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState('');
  
  const handleSelectEditorial = (editorialSeleccionada) => {
    setEditorial(editorialSeleccionada);
  };
  
  const handleContinuarRevista = () => {
    setPasoActual(PASOS.ARTICULOS);
  };
  
  const handleContinuarArticulos = () => {
    setPasoActual(PASOS.VISTA_PREVIA);
  };
  
  const handleGenerarArchivo = async () => {
    setCargando(true);
    setError('');
    
    try {
      const datos = {
        editorial,
        revista,
        articulos
      };
      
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
    setEditorial('');
    setRevista({
      nombre: '',
      volumen: '',
      numero: '',
      año: new Date().getFullYear(),
      fecha: 'January-December',
      ruta_base: '',
      url_regresar: '',
      nombre_base_pdf: ''
    });
    setArticulos([]);
    setCodigoPhp('');
    setNombreArchivo('');
    setPasoActual(PASOS.EDITORIAL);
  };
  
  const getPorcentajeProgreso = () => {
    return ((pasoActual - 1) / 3) * 100;
  };
  
  const getNombrePaso = () => {
    switch (pasoActual) {
      case PASOS.EDITORIAL: return 'Seleccionar Editorial';
      case PASOS.REVISTA: return 'Información de la Revista';
      case PASOS.ARTICULOS: return 'Agregar Artículos';
      case PASOS.VISTA_PREVIA: return 'Vista Previa y Descarga';
      default: return '';
    }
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
          <p className="text-white text-lg md:text-xl opacity-90">
            Sistema para Revistas Académicas
          </p>
        </div>
        
        {/* Barra de progreso */}
        <div className="glass rounded-xl p-6 mb-6">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm font-semibold text-gray-700">
              Paso {pasoActual} de 4: {getNombrePaso()}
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
            {[1, 2, 3, 4].map((paso) => (
              <div
                key={paso}
                className={`flex items-center space-x-2 ${
                  paso <= pasoActual ? 'text-blue-600' : 'text-gray-400'
                }`}
              >
                <div className={`
                  w-8 h-8 rounded-full flex items-center justify-center font-bold
                  ${paso < pasoActual 
                    ? 'bg-green-500 text-white' 
                    : paso === pasoActual 
                      ? 'bg-blue-500 text-white' 
                      : 'bg-gray-300 text-gray-600'}
                `}>
                  {paso < pasoActual ? <FaCheckCircle size={20} /> : paso}
                </div>
                <span className="hidden sm:block text-xs font-medium">
                  {paso === 1 && 'Editorial'}
                  {paso === 2 && 'Revista'}
                  {paso === 3 && 'Artículos'}
                  {paso === 4 && 'Generar'}
                </span>
              </div>
            ))}
          </div>
        </div>
        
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
            />
          )}
          
          {pasoActual === PASOS.REVISTA && (
            <FormRevista
              revista={revista}
              onChange={setRevista}
              onSubmit={handleContinuarRevista}
            />
          )}
          
          {pasoActual === PASOS.ARTICULOS && (
            <FormArticulos
              articulos={articulos}
              onChange={setArticulos}
              onContinuar={handleContinuarArticulos}
              nombreBasePdf={revista.nombre_base_pdf}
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
        
        {/* Botones de navegación */}
        <div className="flex gap-3">
          {pasoActual > PASOS.EDITORIAL && !codigoPhp && (
            <button
              onClick={handleRegresar}
              className="btn-hover bg-white text-gray-700 font-semibold py-3 px-6 rounded-lg flex items-center space-x-2 shadow-lg border-2 border-gray-300"
            >
              <FaArrowLeft />
              <span>Regresar</span>
            </button>
          )}
          
          {pasoActual === PASOS.EDITORIAL && editorial && (
            <button
              onClick={() => setPasoActual(PASOS.REVISTA)}
              className="btn-hover bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-bold py-3 px-6 rounded-lg flex items-center space-x-2 shadow-lg ml-auto"
            >
              <span>Continuar</span>
            </button>
          )}
          
          {codigoPhp && (
            <button
              onClick={handleNuevoArchivo}
              className="btn-hover bg-gradient-to-r from-green-500 to-emerald-500 text-white font-bold py-3 px-6 rounded-lg shadow-lg mx-auto"
            >
              Generar Nuevo Archivo
            </button>
          )}
        </div>
        
        {/* Footer */}
        <div className="text-center mt-8 text-white opacity-80">
          <p className="text-sm">
            © {new Date().getFullYear()} Sistema Generador de Archivos PHP
          </p>
          <p className="text-xs mt-1">
            ECORFAN • RINOE • PIREQA • MAVERIK
          </p>
        </div>
      </div>
    </div>
  );
}

export default App;
