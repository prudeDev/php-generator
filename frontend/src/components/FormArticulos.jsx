import React, { useState } from 'react';
import { FaPlus, FaTrash, FaArrowRight, FaFile } from 'react-icons/fa';

export default function FormArticulos({ articulos, onChange, onContinuar, nombreBasePdf }) {
  const [articuloActual, setArticuloActual] = useState({
    titulo: '',
    autores: '',
    instituciones: ['']
  });
  
  const [errores, setErrores] = useState({});
  
  const handleChangeArticulo = (e) => {
    const { name, value } = e.target;
    setArticuloActual({ ...articuloActual, [name]: value });
    
    // Limpiar error al escribir
    if (errores[name]) {
      setErrores({ ...errores, [name]: null });
    }
  };
  
  const handleChangeInstitucion = (index, value) => {
    const nuevasInstituciones = [...articuloActual.instituciones];
    nuevasInstituciones[index] = value;
    setArticuloActual({ ...articuloActual, instituciones: nuevasInstituciones });
  };
  
  const agregarInstitucion = () => {
    setArticuloActual({
      ...articuloActual,
      instituciones: [...articuloActual.instituciones, '']
    });
  };
  
  const eliminarInstitucion = (index) => {
    if (articuloActual.instituciones.length > 1) {
      const nuevasInstituciones = articuloActual.instituciones.filter((_, i) => i !== index);
      setArticuloActual({ ...articuloActual, instituciones: nuevasInstituciones });
    }
  };
  
  const validarArticulo = () => {
    const nuevosErrores = {};
    
    if (!articuloActual.titulo.trim()) {
      nuevosErrores.titulo = 'El título es requerido';
    }
    
    if (!articuloActual.autores.trim()) {
      nuevosErrores.autores = 'Los autores son requeridos';
    }
    
    const institucionesValidas = articuloActual.instituciones.filter(inst => inst.trim());
    if (institucionesValidas.length === 0) {
      nuevosErrores.instituciones = 'Debe agregar al menos una institución';
    }
    
    setErrores(nuevosErrores);
    return Object.keys(nuevosErrores).length === 0;
  };
  
  const agregarArticulo = () => {
    if (validarArticulo()) {
      const nuevoArticulo = {
        ...articuloActual,
        instituciones: articuloActual.instituciones.filter(inst => inst.trim())
      };
      
      onChange([...articulos, nuevoArticulo]);
      
      // Limpiar formulario
      setArticuloActual({
        titulo: '',
        autores: '',
        instituciones: ['']
      });
      setErrores({});
    }
  };
  
  const eliminarArticulo = (index) => {
    const nuevosArticulos = articulos.filter((_, i) => i !== index);
    onChange(nuevosArticulos);
  };
  
  const handleContinuar = () => {
    if (articulos.length === 0) {
      alert('Debes agregar al menos un artículo');
      return;
    }
    onContinuar();
  };
  
  const generarNombrePdf = (numero) => {
    return `${nombreBasePdf || 'XXX'}_${String(numero).padStart(2, '0')}.pdf`;
  };
  
  return (
    <div className="animate-fade-in">
      <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">
        Gestión de Artículos
      </h2>
      
      {/* Formulario para agregar artículo */}
      <div className="bg-white p-6 rounded-xl shadow-lg mb-6 border-2 border-gray-200">
        <h3 className="text-xl font-semibold text-gray-700 mb-4">
          Agregar Nuevo Artículo
        </h3>
        
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Título del Artículo *
            </label>
            <input
              type="text"
              name="titulo"
              value={articuloActual.titulo}
              onChange={handleChangeArticulo}
              className={`
                w-full px-4 py-3 rounded-lg border-2 transition-all input-glow
                ${errores.titulo ? 'border-red-500' : 'border-gray-300'}
              `}
              placeholder="Ej: Information System for degree support"
            />
            {errores.titulo && (
              <p className="text-red-500 text-sm mt-1">{errores.titulo}</p>
            )}
          </div>
          
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Autores (separados por comas) *
            </label>
            <input
              type="text"
              name="autores"
              value={articuloActual.autores}
              onChange={handleChangeArticulo}
              className={`
                w-full px-4 py-3 rounded-lg border-2 transition-all input-glow
                ${errores.autores ? 'border-red-500' : 'border-gray-300'}
              `}
              placeholder="Ej: Morales-Piña, Diana, Barrón-Pérez, Sofia"
            />
            {errores.autores && (
              <p className="text-red-500 text-sm mt-1">{errores.autores}</p>
            )}
          </div>
          
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Instituciones *
            </label>
            {articuloActual.instituciones.map((institucion, index) => (
              <div key={index} className="flex gap-2 mb-2">
                <input
                  type="text"
                  value={institucion}
                  onChange={(e) => handleChangeInstitucion(index, e.target.value)}
                  className="flex-1 px-4 py-3 rounded-lg border-2 border-gray-300 transition-all input-glow"
                  placeholder={`Institución ${index + 1}`}
                />
                {articuloActual.instituciones.length > 1 && (
                  <button
                    type="button"
                    onClick={() => eliminarInstitucion(index)}
                    className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
                  >
                    <FaTrash />
                  </button>
                )}
              </div>
            ))}
            {errores.instituciones && (
              <p className="text-red-500 text-sm mt-1">{errores.instituciones}</p>
            )}
            
            <button
              type="button"
              onClick={agregarInstitucion}
              className="mt-2 px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors flex items-center space-x-2"
            >
              <FaPlus size={14} />
              <span>Agregar Institución</span>
            </button>
          </div>
          
          <button
            type="button"
            onClick={agregarArticulo}
            className="w-full btn-hover bg-gradient-to-r from-green-500 to-emerald-500 text-white font-bold py-3 px-6 rounded-lg flex items-center justify-center space-x-2"
          >
            <FaPlus />
            <span>Agregar Artículo</span>
          </button>
        </div>
      </div>
      
      {/* Lista de artículos agregados */}
      {articulos.length > 0 && (
        <div className="mb-6">
          <h3 className="text-xl font-semibold text-gray-700 mb-4">
            Artículos Agregados ({articulos.length})
          </h3>
          
          <div className="space-y-3">
            {articulos.map((articulo, index) => (
              <div
                key={index}
                className="bg-white p-4 rounded-lg shadow-md border-l-4 border-blue-500 hover:shadow-lg transition-shadow"
              >
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-2">
                      <FaFile className="text-blue-500" />
                      <span className="text-xs font-mono text-gray-500">
                        {generarNombrePdf(index + 1)}
                      </span>
                    </div>
                    <h4 className="font-bold text-gray-800 mb-1">
                      {index + 1}. {articulo.titulo}
                    </h4>
                    <p className="text-sm text-gray-600 italic mb-1">
                      {articulo.autores}
                    </p>
                    <div className="text-sm text-gray-600">
                      {articulo.instituciones.map((inst, idx) => (
                        <p key={idx} className="ml-4">• {inst}</p>
                      ))}
                    </div>
                  </div>
                  
                  <button
                    onClick={() => eliminarArticulo(index)}
                    className="ml-4 p-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
                  >
                    <FaTrash />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
      
      {articulos.length > 0 && (
        <button
          onClick={handleContinuar}
          className="w-full btn-hover bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-bold py-4 px-6 rounded-lg flex items-center justify-center space-x-2"
        >
          <span>Continuar a Vista Previa</span>
          <FaArrowRight />
        </button>
      )}
    </div>
  );
}
