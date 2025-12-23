import React, { useState } from 'react';
import { FaPlus, FaTrash, FaArrowRight, FaBook } from 'react-icons/fa';

export default function FormBooklet({ booklet, onChange, onSubmit }) {
  const [areaActual, setAreaActual] = useState({
    nombre: '',
    carpeta: '',
    articulos: []
  });
  
  const [articuloActual, setArticuloActual] = useState({
    titulo: '',
    autores: '',
    numero_archivo: ''
  });

  const [errores, setErrores] = useState({});

  const handleChangeBooklet = (e) => {
    const { name, value } = e.target;
    onChange({ ...booklet, [name]: value });
  };

  const handleChangeArea = (e) => {
    const { name, value } = e.target;
    setAreaActual({ ...areaActual, [name]: value });
  };

  const handleChangeArticulo = (e) => {
    const { name, value } = e.target;
    setArticuloActual({ ...articuloActual, [name]: value });
  };

  const agregarArticuloAArea = () => {
    if (!articuloActual.titulo || !articuloActual.autores || !articuloActual.numero_archivo) {
      setErrores({ articulo: 'Todos los campos del artículo son requeridos' });
      return;
    }

    setAreaActual({
      ...areaActual,
      articulos: [...areaActual.articulos, articuloActual]
    });

    setArticuloActual({
      titulo: '',
      autores: '',
      numero_archivo: ''
    });
    setErrores({});
  };

  const eliminarArticuloDeArea = (index) => {
    const nuevosArticulos = areaActual.articulos.filter((_, i) => i !== index);
    setAreaActual({ ...areaActual, articulos: nuevosArticulos });
  };

  const agregarArea = () => {
    if (!areaActual.nombre || !areaActual.carpeta) {
      setErrores({ area: 'El nombre y carpeta del área son requeridos' });
      return;
    }

    if (areaActual.articulos.length === 0) {
      setErrores({ area: 'Debes agregar al menos un artículo al área' });
      return;
    }

    onChange({
      ...booklet,
      areas: [...(booklet.areas || []), areaActual]
    });

    setAreaActual({
      nombre: '',
      carpeta: '',
      articulos: []
    });
    setErrores({});
  };

  const eliminarArea = (index) => {
    const nuevasAreas = booklet.areas.filter((_, i) => i !== index);
    onChange({ ...booklet, areas: nuevasAreas });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!booklet.titulo_booklet || !booklet.ruta_base || !booklet.url_regresar) {
      setErrores({ general: 'Faltan campos obligatorios del booklet' });
      return;
    }

    if (!booklet.areas || booklet.areas.length === 0) {
      setErrores({ general: 'Debes agregar al menos un área con artículos' });
      return;
    }

    onSubmit();
  };

  return (
    <div className="animate-fade-in">
      <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">
        Información del Booklet
      </h2>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Datos generales del Booklet */}
        <div className="bg-white p-6 rounded-lg shadow-md border-2 border-blue-200">
          <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
            <FaBook className="mr-2 text-blue-600" />
            Datos Generales
          </h3>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Título del Booklet *
              </label>
              <input
                type="text"
                name="titulo_booklet"
                value={booklet.titulo_booklet}
                onChange={handleChangeBooklet}
                className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 transition-all input-glow"
                placeholder="Ej: Booklet International Conference Science, Technology and Innovation - 2024"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Ruta Base *
              </label>
              <input
                type="text"
                name="ruta_base"
                value={booklet.ruta_base}
                onChange={handleChangeBooklet}
                className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 transition-all input-glow"
                placeholder="Ej: /booklets/International_Conference_Science_Technology_and_Innovation/"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                URL Regresar (sin /) *
              </label>
              <input
                type="text"
                name="url_regresar"
                value={booklet.url_regresar}
                onChange={handleChangeBooklet}
                className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 transition-all input-glow"
                placeholder="Ej: booklets"
              />
            </div>
          </div>
        </div>

        {/* Agregar Área */}
        <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-6 rounded-lg shadow-md border-2 border-purple-200">
          <h3 className="text-xl font-bold text-gray-800 mb-4">
            Agregar Área
          </h3>

          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Nombre del Área *
                </label>
                <input
                  type="text"
                  name="nombre"
                  value={areaActual.nombre}
                  onChange={handleChangeArea}
                  className="w-full px-4 py-3 rounded-lg border-2 border-gray-300"
                  placeholder="Ej: Area IV Humanities and Behavioral Sciences"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Carpeta del Área *
                </label>
                <input
                  type="text"
                  name="carpeta"
                  value={areaActual.carpeta}
                  onChange={handleChangeArea}
                  className="w-full px-4 py-3 rounded-lg border-2 border-gray-300"
                  placeholder="Ej: AREA_IV-HUMANITIES_AND_BEHAVIORAL_SCIENCES"
                />
              </div>
            </div>

            {/* Agregar artículo al área */}
            <div className="bg-white p-4 rounded-lg border-2 border-gray-200">
              <h4 className="text-lg font-semibold text-gray-700 mb-3">
                Agregar Artículo al Área
              </h4>
              
              <div className="space-y-3">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">
                    Título del Artículo *
                  </label>
                  <input
                    type="text"
                    name="titulo"
                    value={articuloActual.titulo}
                    onChange={handleChangeArticulo}
                    className="w-full px-3 py-2 rounded border-2 border-gray-300"
                    placeholder="Ej: Tourism education of the future..."
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">
                    Autores *
                  </label>
                  <input
                    type="text"
                    name="autores"
                    value={articuloActual.autores}
                    onChange={handleChangeArticulo}
                    className="w-full px-3 py-2 rounded border-2 border-gray-300"
                    placeholder="Ej: Agraz-López, María Celina, Ramírez-Jiménez, Armando"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">
                    Número de Archivo (solo el número) *
                  </label>
                  <input
                    type="text"
                    name="numero_archivo"
                    value={articuloActual.numero_archivo}
                    onChange={handleChangeArticulo}
                    className="w-full px-3 py-2 rounded border-2 border-gray-300"
                    placeholder="Ej: 001, 002, 003..."
                  />
                  <p className="text-xs text-gray-500 mt-1">
                    Se generará como: ECOR-{articuloActual.numero_archivo || 'XXX'}.pdf
                  </p>
                </div>

                <button
                  type="button"
                  onClick={agregarArticuloAArea}
                  className="w-full bg-blue-500 text-white py-2 rounded-lg flex items-center justify-center space-x-2 hover:bg-blue-600"
                >
                  <FaPlus />
                  <span>Agregar Artículo</span>
                </button>
              </div>

              {/* Lista de artículos del área actual */}
              {areaActual.articulos.length > 0 && (
                <div className="mt-4">
                  <h5 className="font-semibold text-gray-700 mb-2">
                    Artículos en esta área ({areaActual.articulos.length}):
                  </h5>
                  <div className="space-y-2">
                    {areaActual.articulos.map((art, idx) => (
                      <div key={idx} className="flex items-start justify-between p-3 bg-gray-50 rounded border">
                        <div className="flex-1">
                          <p className="font-semibold text-sm">{art.titulo}</p>
                          <p className="text-xs text-gray-600 italic">{art.autores}</p>
                          <p className="text-xs text-blue-600">ECOR-{art.numero_archivo}.pdf</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => eliminarArticuloDeArea(idx)}
                          className="text-red-500 hover:text-red-700 ml-2"
                        >
                          <FaTrash size={16} />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {errores.articulo && (
              <p className="text-red-500 text-sm">{errores.articulo}</p>
            )}
            {errores.area && (
              <p className="text-red-500 text-sm">{errores.area}</p>
            )}

            <button
              type="button"
              onClick={agregarArea}
              className="w-full bg-purple-500 text-white py-3 rounded-lg flex items-center justify-center space-x-2 hover:bg-purple-600 font-bold"
            >
              <FaPlus />
              <span>Guardar Área</span>
            </button>
          </div>
        </div>

        {/* Áreas agregadas */}
        {booklet.areas && booklet.areas.length > 0 && (
          <div className="bg-green-50 p-6 rounded-lg shadow-md border-2 border-green-200">
            <h3 className="text-xl font-bold text-gray-800 mb-4">
              Áreas del Booklet ({booklet.areas.length})
            </h3>
            <div className="space-y-4">
              {booklet.areas.map((area, idx) => (
                <div key={idx} className="bg-white p-4 rounded-lg border-2 border-gray-200">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1">
                      <h4 className="font-bold text-lg">{area.nombre}</h4>
                      <p className="text-sm text-gray-600">Carpeta: {area.carpeta}</p>
                      <p className="text-sm text-blue-600">{area.articulos.length} artículos</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => eliminarArea(idx)}
                      className="text-red-500 hover:text-red-700"
                    >
                      <FaTrash size={20} />
                    </button>
                  </div>
                  
                  <div className="mt-3 space-y-1">
                    {area.articulos.map((art, artIdx) => (
                      <div key={artIdx} className="text-sm bg-gray-50 p-2 rounded">
                        <span className="font-semibold">{artIdx + 1}.</span> {art.titulo}
                        <span className="text-blue-600 ml-2">(ECOR-{art.numero_archivo}.pdf)</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {errores.general && (
          <div className="bg-red-50 border-2 border-red-200 p-4 rounded-lg">
            <p className="text-red-600 font-semibold">{errores.general}</p>
          </div>
        )}

        <button
          type="submit"
          className="w-full btn-hover bg-gradient-to-r from-green-500 to-emerald-500 text-white font-bold py-4 px-6 rounded-lg flex items-center justify-center space-x-2 mt-6"
        >
          <span>Continuar</span>
          <FaArrowRight />
        </button>
      </form>
    </div>
  );
}
