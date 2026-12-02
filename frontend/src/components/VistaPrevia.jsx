import React, { useState } from 'react';
import { FaDownload, FaCopy, FaCheckCircle, FaSpinner } from 'react-icons/fa';

const descargar = (contenido, nombre) => {
  const blob = new Blob([contenido], { type: 'text/plain' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = nombre;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
};

export default function VistaPrevia({ codigoPhp: codigoPrincipal, nombreArchivo: nombrePrincipal, archivos = [], onGenerar, cargando }) {
  const [copiado, setCopiado] = useState(false);
  const [archivoActivo, setArchivoActivo] = useState(0);

  // Algunas publicaciones (ej: Actas) generan varios archivos
  const listaArchivos = archivos.length > 0
    ? archivos
    : [{ filename: nombrePrincipal, content: codigoPrincipal }];
  const { filename: nombreArchivo, content: codigoPhp } = listaArchivos[archivoActivo] || listaArchivos[0];
  const multiplesArchivos = listaArchivos.length > 1;

  const copiarCodigo = () => {
    navigator.clipboard.writeText(codigoPhp);
    setCopiado(true);
    setTimeout(() => setCopiado(false), 2000);
  };

  const descargarArchivo = () => {
    descargar(codigoPhp, nombreArchivo);
  };

  const descargarTodos = () => {
    listaArchivos.forEach(({ filename, content }) => descargar(content, filename));
  };

  const contarLineas = () => {
    return codigoPhp ? codigoPhp.split('\n').length : 0;
  };
  
  return (
    <div className="animate-fade-in">
      <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">
        Vista Previa y Descarga
      </h2>
      
      {!codigoPrincipal ? (
        <div className="text-center">
          <button
            onClick={onGenerar}
            disabled={cargando}
            className={`
              btn-hover bg-gradient-to-r from-purple-500 to-violet-500 
              text-white font-bold py-4 px-8 rounded-lg 
              flex items-center justify-center space-x-2 mx-auto
              ${cargando ? 'opacity-50 cursor-not-allowed' : ''}
            `}
          >
            {cargando ? (
              <>
                <FaSpinner className="spin-slow" />
                <span>Generando archivo...</span>
              </>
            ) : (
              <>
                <FaDownload />
                <span>Generar Archivo PHP</span>
              </>
            )}
          </button>
          
          {cargando && (
            <p className="text-gray-600 mt-4 animate-pulse">
              Por favor espera mientras se genera tu archivo...
            </p>
          )}
        </div>
      ) : (
        <div className="space-y-4">
          {/* Información del archivo */}
          <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-6 rounded-xl border-2 border-green-200">
            <div className="flex items-center justify-center space-x-3 mb-2">
              <FaCheckCircle className="text-green-500" size={32} />
              <h3 className="text-2xl font-bold text-green-700">
                {multiplesArchivos ? `¡${listaArchivos.length} Archivos Generados Exitosamente!` : '¡Archivo Generado Exitosamente!'}
              </h3>
            </div>
            <div className="flex flex-wrap justify-center gap-2 text-gray-700">
              {listaArchivos.map(({ filename }, idx) => (
                <button
                  key={filename}
                  type="button"
                  onClick={() => setArchivoActivo(idx)}
                  className={`font-mono px-3 py-1 rounded border-2 ${
                    idx === archivoActivo ? 'bg-white border-green-500' : 'bg-white/60 border-transparent'
                  } ${multiplesArchivos ? 'cursor-pointer' : 'cursor-default'}`}
                >
                  {filename}
                </button>
              ))}
            </div>
            <p className="text-center text-sm text-gray-600 mt-2">
              {contarLineas()} líneas de código
            </p>
          </div>
          
          {/* Botones de acción */}
          <div className="flex gap-3">
            <button
              onClick={copiarCodigo}
              className="flex-1 btn-hover bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-bold py-3 px-6 rounded-lg flex items-center justify-center space-x-2"
            >
              {copiado ? (
                <>
                  <FaCheckCircle />
                  <span>¡Copiado!</span>
                </>
              ) : (
                <>
                  <FaCopy />
                  <span>Copiar Código</span>
                </>
              )}
            </button>
            
            <button
              onClick={descargarArchivo}
              className="flex-1 btn-hover bg-gradient-to-r from-purple-500 to-violet-500 text-white font-bold py-3 px-6 rounded-lg flex items-center justify-center space-x-2"
            >
              <FaDownload />
              <span>Descargar Archivo</span>
            </button>

            {multiplesArchivos && (
              <button
                onClick={descargarTodos}
                className="flex-1 btn-hover bg-gradient-to-r from-green-500 to-emerald-500 text-white font-bold py-3 px-6 rounded-lg flex items-center justify-center space-x-2"
              >
                <FaDownload />
                <span>Descargar Todos ({listaArchivos.length})</span>
              </button>
            )}
          </div>
          
          {/* Vista previa del código */}
          <div className="bg-gray-900 rounded-xl overflow-hidden shadow-xl">
            <div className="bg-gray-800 px-4 py-2 flex items-center space-x-2">
              <div className="flex space-x-1.5">
                <div className="w-3 h-3 rounded-full bg-red-500"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                <div className="w-3 h-3 rounded-full bg-green-500"></div>
              </div>
              <span className="text-gray-400 text-sm font-mono ml-3">
                {nombreArchivo}
              </span>
            </div>
            
            <div className="p-4 overflow-x-auto max-h-96">
              <pre className="text-sm">
                <code className="text-green-400 font-mono">
                  {codigoPhp}
                </code>
              </pre>
            </div>
          </div>
          
          {/* Información adicional */}
          <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded">
            <p className="text-sm text-gray-700">
              <strong>💡 Próximos pasos:</strong>
            </p>
            <ul className="text-sm text-gray-600 mt-2 space-y-1">
              <li>• El archivo se ha guardado en la carpeta de la editorial correspondiente</li>
              <li>• Puedes copiarlo al portapapeles o descargarlo directamente</li>
              <li>• Sube el archivo PHP a tu servidor web</li>
              <li>• Verifica que los enlaces a los PDFs sean correctos</li>
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}
