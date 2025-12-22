import React, { useState } from 'react';
import { FaSave, FaArrowRight } from 'react-icons/fa';

export default function FormRevista({ revista, onChange, onSubmit, tipoPublicacion, editorial }) {
  const [errores, setErrores] = useState({});
  
  // Determinar labels según tipo de publicación
  const esAfiliaciones = tipoPublicacion === 'JOURNAL_AFILIACIONES';
  const labelNombre = esAfiliaciones ? 'País del Journal *' : 'Nombre de la Revista *';
  const placeholderNombre = esAfiliaciones 
    ? 'Ej: Bolivia, Republic of Peru, etc.' 
    : 'Ej: Journal of Information Technologies';
  
  const validarCampo = (nombre, valor) => {
    const nuevosErrores = { ...errores };
    
    if (!valor || valor.trim() === '') {
      nuevosErrores[nombre] = 'Este campo es requerido';
    } else {
      delete nuevosErrores[nombre];
    }
    
    if (nombre === 'año') {
      const año = parseInt(valor);
      if (isNaN(año) || año < 1900 || año > 2100) {
        nuevosErrores[nombre] = 'Año inválido (1900-2100)';
      } else {
        delete nuevosErrores[nombre];
      }
    }
    
    setErrores(nuevosErrores);
  };
  
  const handleChange = (e) => {
    const { name, value } = e.target;
    onChange({ ...revista, [name]: value });
    validarCampo(name, value);
  };
  
  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validar todos los campos
    const camposRequeridos = ['nombre', 'volumen', 'numero', 'año', 'ruta_base', 'url_regresar', 'nombre_base_pdf'];
    let hayErrores = false;
    
    camposRequeridos.forEach(campo => {
      if (!revista[campo] || revista[campo].toString().trim() === '') {
        validarCampo(campo, '');
        hayErrores = true;
      }
    });
    
    if (!hayErrores && Object.keys(errores).length === 0) {
      onSubmit();
    }
  };
  
  return (
    <div className="animate-fade-in">
      <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">
        Información de la Revista
      </h2>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            {labelNombre}
          </label>
          <input
            type="text"
            name="nombre"
            value={revista.nombre}
            onChange={handleChange}
            className={`
              w-full px-4 py-3 rounded-lg border-2 
              transition-all input-glow
              ${errores.nombre ? 'border-red-500' : 'border-gray-300'}
            `}
            placeholder={placeholderNombre}
          />
          {errores.nombre && (
            <p className="text-red-500 text-sm mt-1">{errores.nombre}</p>
          )}
        </div>
        
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Volumen *
            </label>
            <input
              type="text"
              name="volumen"
              value={revista.volumen}
              onChange={handleChange}
              className={`
                w-full px-4 py-3 rounded-lg border-2 
                transition-all input-glow
                ${errores.volumen ? 'border-red-500' : 'border-gray-300'}
              `}
              placeholder="Ej: 12"
            />
            {errores.volumen && (
              <p className="text-red-500 text-sm mt-1">{errores.volumen}</p>
            )}
          </div>
          
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Número *
            </label>
            <input
              type="text"
              name="numero"
              value={revista.numero}
              onChange={handleChange}
              className={`
                w-full px-4 py-3 rounded-lg border-2 
                transition-all input-glow
                ${errores.numero ? 'border-red-500' : 'border-gray-300'}
              `}
              placeholder="Ej: 32"
            />
            {errores.numero && (
              <p className="text-red-500 text-sm mt-1">{errores.numero}</p>
            )}
          </div>
        </div>
        
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Año *
          </label>
          <input
            type="number"
            name="año"
            value={revista.año}
            onChange={handleChange}
            className={`
              w-full px-4 py-3 rounded-lg border-2 
              transition-all input-glow
              ${errores.año ? 'border-red-500' : 'border-gray-300'}
            `}
            placeholder="Ej: 2025"
          />
          {errores.año && (
            <p className="text-red-500 text-sm mt-1">{errores.año}</p>
          )}
        </div>
        
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Fecha (Opcional)
          </label>
          <input
            type="text"
            name="fecha"
            value={revista.fecha}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 transition-all input-glow"
            placeholder="Ej: January-December"
          />
        </div>
        
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Ruta Base de Artículos *
          </label>
          <input
            type="text"
            name="ruta_base"
            value={revista.ruta_base}
            onChange={handleChange}
            className={`
              w-full px-4 py-3 rounded-lg border-2 
              transition-all input-glow
              ${errores.ruta_base ? 'border-red-500' : 'border-gray-300'}
            `}
            placeholder="Ej: /2025/12/32/"
          />
          {errores.ruta_base && (
            <p className="text-red-500 text-sm mt-1">{errores.ruta_base}</p>
          )}
        </div>
        
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            URL Botón Regresar *
          </label>
          <input
            type="text"
            name="url_regresar"
            value={revista.url_regresar}
            onChange={handleChange}
            className={`
              w-full px-4 py-3 rounded-lg border-2 
              transition-all input-glow
              ${errores.url_regresar ? 'border-red-500' : 'border-gray-300'}
            `}
            placeholder="Ej: https://ecorfan.org/journals/"
          />
          {errores.url_regresar && (
            <p className="text-red-500 text-sm mt-1">{errores.url_regresar}</p>
          )}
        </div>
        
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Nombre Base para PDFs *
          </label>
          <input
            type="text"
            name="nombre_base_pdf"
            value={revista.nombre_base_pdf}
            onChange={handleChange}
            className={`
              w-full px-4 py-3 rounded-lg border-2 
              transition-all input-glow
              ${errores.nombre_base_pdf ? 'border-red-500' : 'border-gray-300'}
            `}
            placeholder="Ej: JIT"
          />
          {errores.nombre_base_pdf && (
            <p className="text-red-500 text-sm mt-1">{errores.nombre_base_pdf}</p>
          )}
          <p className="text-xs text-gray-500 mt-1">
            Los PDFs se generarán como: {revista.nombre_base_pdf || 'XXX'}-01.pdf, {revista.nombre_base_pdf || 'XXX'}-02.pdf, etc.
          </p>
        </div>
        
        {/* Checkbox Crossmark/PlumX Global - Solo para ECORFAN */}
        {editorial === 'ECORFAN' && (
          <div className="flex items-center space-x-3 p-4 bg-gray-50 rounded-lg border-2 border-gray-200">
            <input
              type="checkbox"
              name="incluirCrossmarkPlumX"
              id="incluirCrossmarkPlumX"
              checked={revista.incluirCrossmarkPlumX !== undefined ? revista.incluirCrossmarkPlumX : true}
              onChange={(e) => onChange({ ...revista, incluirCrossmarkPlumX: e.target.checked })}
              className="w-5 h-5 text-blue-600 rounded focus:ring-2 focus:ring-blue-500"
            />
            <label htmlFor="incluirCrossmarkPlumX" className="text-sm font-semibold text-gray-700 cursor-pointer">
              Incluir enlaces de Crossmark, PlumX y Redes Sociales en todos los artículos
            </label>
          </div>
        )}
        
        <button
          type="submit"
          className="w-full btn-hover bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-bold py-4 px-6 rounded-lg flex items-center justify-center space-x-2 mt-6"
        >
          <span>Continuar</span>
          <FaArrowRight />
        </button>
      </form>
    </div>
  );
}
