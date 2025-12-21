import React, { useState } from 'react';
import { FaPlus, FaTrash, FaBook, FaCheckCircle } from 'react-icons/fa';

export default function FormHandbook({ handbook, onChange, onSubmit }) {
  const [articuloActual, setArticuloActual] = useState({
    titulo: '',
    autores: ''
  });

  const [errores, setErrores] = useState({});

  const handleChangeHandbook = (e) => {
    const { name, value } = e.target;
    const valorProcesado = name === 'numero_tomo' ? parseInt(value) || '' : value;
    onChange({
      ...handbook,
      [name]: valorProcesado
    });
  };

  const handleChangeArticulo = (e) => {
    const { name, value, type, checked } = e.target;
    setArticuloActual({
      ...articuloActual,
      [name]: type === 'checkbox' ? checked : value
    });
  };

  const validarArticulo = () => {
    const nuevosErrores = {};
    
    if (!articuloActual.titulo.trim()) {
      nuevosErrores.titulo = 'El título es requerido';
    }
    
    if (!articuloActual.autores.trim()) {
      nuevosErrores.autores = 'Los autores son requeridos';
    }
    
    setErrores(nuevosErrores);
    return Object.keys(nuevosErrores).length === 0;
  };

  const agregarArticulo = () => {
    if (validarArticulo()) {
      const articulos = handbook.articulos || [];
      onChange({
        ...handbook,
        articulos: [...articulos, { ...articuloActual }]
      });
      
      // Limpiar formulario
      setArticuloActual({
        titulo: '',
        autores: ''
      });
      setErrores({});
    }
  };

  const eliminarArticulo = (index) => {
    const nuevosArticulos = (handbook.articulos || []).filter((_, i) => i !== index);
    onChange({
      ...handbook,
      articulos: nuevosArticulos
    });
  };

  const handleContinuar = () => {
    // Validar campos principales
    if (!handbook.titulo_handbook || !handbook.numero_tomo || !handbook.nombre_base_archivos) {
      alert('Por favor completa todos los campos requeridos del handbook');
      return;
    }

    // Validar que haya al menos un artículo
    if (!handbook.articulos || handbook.articulos.length === 0) {
      alert('Debes agregar al menos un artículo');
      return;
    }

    onSubmit();
  };

  return (
    <div className="animate-fade-in">
      <div className="flex items-center justify-center mb-6">
        <FaBook className="text-blue-600 mr-3" size={32} />
        <h2 className="text-3xl font-bold text-gray-800">
          Información del Handbook
        </h2>
      </div>

      <div className="space-y-6">
        {/* Información General del Handbook */}
        <div className="bg-white p-6 rounded-xl shadow-lg border-2 border-blue-200">
          <h3 className="text-xl font-semibold text-gray-700 mb-4">
            Datos Generales
          </h3>
          
          <div className="space-y-4">
            {/* Título del Handbook */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Título del Handbook *
              </label>
              <input
                type="text"
                name="titulo_handbook"
                value={handbook.titulo_handbook || ''}
                onChange={handleChangeHandbook}
                placeholder="Ej: Experiencias de Mentorías en STEM en Instituciones de Educación Superior"
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none transition-all"
                required
              />
            </div>

            {/* Número de Tomo */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Número de Tomo *
              </label>
              <input
                type="number"
                name="numero_tomo"
                value={handbook.numero_tomo || ''}
                onChange={handleChangeHandbook}
                placeholder="Ej: 1"
                min="1"
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none transition-all"
                required
              />
            </div>

            {/* Nombre Base de Archivos */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Nombre Base de Archivos *
              </label>
              <input
                type="text"
                name="nombre_base_archivos"
                value={handbook.nombre_base_archivos || ''}
                onChange={handleChangeHandbook}
                placeholder="Ej: Handbooks_Experiencias_de_Mentorias_en_STEM_TI"
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none transition-all"
                required
              />
              <p className="text-xs text-gray-500 mt-1">
                Este nombre se usará para generar las rutas de los PDFs
              </p>
            </div>

            {/* Checkbox Crossmark/PlumX Global */}
            <div className="flex items-center space-x-3 p-4 bg-gray-50 rounded-lg border-2 border-gray-200">
              <input
                type="checkbox"
                name="incluirCrossmarkPlumX"
                id="incluirCrossmarkPlumX"
                checked={handbook.incluirCrossmarkPlumX || false}
                onChange={(e) => onChange({ ...handbook, incluirCrossmarkPlumX: e.target.checked })}
                className="w-5 h-5 text-blue-600 rounded focus:ring-2 focus:ring-blue-500"
              />
              <label htmlFor="incluirCrossmarkPlumX" className="text-sm font-semibold text-gray-700 cursor-pointer">
                Incluir enlaces de Crossmark, PlumX y Redes Sociales en todos los artículos
              </label>
            </div>
          </div>
        </div>

        {/* Formulario para agregar artículos */}
        <div className="bg-white p-6 rounded-xl shadow-lg border-2 border-gray-200">
          <h3 className="text-xl font-semibold text-gray-700 mb-4">
            Agregar Artículo
          </h3>
          
          <div className="space-y-4">
            {/* Título del Artículo */}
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
                  w-full px-4 py-3 rounded-lg border-2 transition-all
                  ${errores.titulo ? 'border-red-500' : 'border-gray-300'}
                `}
                placeholder="Ej: Perceptions and motivation toward science in high school students"
              />
              {errores.titulo && (
                <p className="text-red-500 text-sm mt-1">{errores.titulo}</p>
              )}
            </div>

            {/* Autores */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Autores *
              </label>
              <input
                type="text"
                name="autores"
                value={articuloActual.autores}
                onChange={handleChangeArticulo}
                className={`
                  w-full px-4 py-3 rounded-lg border-2 transition-all
                  ${errores.autores ? 'border-red-500' : 'border-gray-300'}
                `}
                placeholder="Ej: Arias-González, María del Carmen"
              />
              {errores.autores && (
                <p className="text-red-500 text-sm mt-1">{errores.autores}</p>
              )}
              <p className="text-xs text-gray-500 mt-1">
                Separar autores con comas si hay varios
              </p>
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
        {handbook.articulos && handbook.articulos.length > 0 && (
          <div className="bg-white p-6 rounded-xl shadow-lg border-2 border-gray-200">
            <h3 className="text-xl font-semibold text-gray-700 mb-4">
              Artículos Agregados ({handbook.articulos.length})
            </h3>
            
            <div className="space-y-3">
              {handbook.articulos.map((articulo, index) => (
                <div
                  key={index}
                  className="bg-gray-50 p-4 rounded-lg border-l-4 border-blue-500"
                >
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <h4 className="font-bold text-gray-800 mb-1">
                        {index + 1}. {articulo.titulo}
                      </h4>
                      <p className="text-sm text-gray-600 italic mb-2">
                        {articulo.autores}
                      </p>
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

        {/* Botón continuar */}
        {handbook.articulos && handbook.articulos.length > 0 && (
          <button
            onClick={handleContinuar}
            className="w-full btn-hover bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-bold py-4 px-6 rounded-lg shadow-lg"
          >
            Continuar a Vista Previa
          </button>
        )}
      </div>
    </div>
  );
}
