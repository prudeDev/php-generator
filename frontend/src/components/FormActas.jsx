import React, { useState } from 'react';
import { FaPlus, FaTrash, FaArrowRight, FaBook, FaEdit } from 'react-icons/fa';
import useFormErrors from '../hooks/useFormErrors';
import InputField from './common/InputField';

const ARTICULO_VACIO = {
  titulo: '',
  autores: '',
  redes_sociales: false,
  url_facebook: '',
  url_x: '',
  doi: ''
};

// Mismo criterio que el backend: "Economic Systems" -> "Economic_Systems"
const nombreBaseDesdeTitulo = (titulo) => titulo
  .normalize('NFD')
  .replace(/[̀-ͯ]/g, '')
  .replace(/[^\w\s-]/g, '')
  .trim()
  .replace(/\s+/g, '_');

export default function FormActas({ actas, onChange, onSubmit }) {
  const [articuloActual, setArticuloActual] = useState(ARTICULO_VACIO);
  const [indiceEdicion, setIndiceEdicion] = useState(null);

  const { errores, validarFormulario, setError, clearError } = useFormErrors();

  const articulos = actas.articulos || [];
  const nombreBase = nombreBaseDesdeTitulo(actas.titulo || '') || 'Nombre';
  const carpeta = `RINOE-${nombreBase}`;

  const handleChangeActas = (e) => {
    const { name, value } = e.target;
    onChange({ ...actas, [name]: value });
  };

  const handleChangeArticulo = (e) => {
    const { name, value, type, checked } = e.target;
    setArticuloActual({ ...articuloActual, [name]: type === 'checkbox' ? checked : value });
  };

  const guardarArticulo = () => {
    if (!articuloActual.titulo.trim() || !articuloActual.autores.trim()) {
      setError('articulo', 'El título y los autores del capítulo son requeridos');
      return;
    }

    const articulo = articuloActual.redes_sociales
      ? {
          ...articuloActual,
          // Se aceptan DOI completos (https://doi.org/...) y se guarda solo el identificador
          doi: articuloActual.doi.trim().replace(/^https?:\/\/(dx\.)?doi\.org\//, '')
        }
      : { ...articuloActual, url_facebook: '', url_x: '', doi: '' };

    const nuevosArticulos = indiceEdicion !== null
      ? articulos.map((art, i) => (i === indiceEdicion ? articulo : art))
      : [...articulos, articulo];

    onChange({ ...actas, articulos: nuevosArticulos });
    setArticuloActual(ARTICULO_VACIO);
    setIndiceEdicion(null);
    clearError('articulo');
  };

  const editarArticulo = (index) => {
    setArticuloActual({ ...ARTICULO_VACIO, ...articulos[index] });
    setIndiceEdicion(index);
  };

  const cancelarEdicion = () => {
    setArticuloActual(ARTICULO_VACIO);
    setIndiceEdicion(null);
  };

  const eliminarArticulo = (index) => {
    onChange({ ...actas, articulos: articulos.filter((_, i) => i !== index) });
    if (indiceEdicion === index) cancelarEdicion();
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const esValido = validarFormulario(
      [
        { nombre: 'titulo' },
        { nombre: 'pdf_issue' }
      ],
      actas
    );

    if (!esValido) {
      setError('general', 'Faltan campos obligatorios del acta');
      return;
    }

    if (articulos.length === 0) {
      setError('general', 'Debes agregar al menos un capítulo');
      return;
    }

    clearError('general');
    onSubmit();
  };

  return (
    <div className="animate-fade-in">
      <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">
        Información del Acta
      </h2>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Datos generales del Acta */}
        <div className="bg-white p-6 rounded-lg shadow-md border-2 border-blue-200">
          <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
            <FaBook className="mr-2 text-blue-600" />
            Datos Generales
          </h3>

          <div className="space-y-4">
            <InputField label="Título del Acta *" name="titulo" value={actas.titulo} onChange={handleChangeActas} placeholder="Ej: Economic Systems" error={errores.titulo} />

            <InputField label="Nombre del PDF (Download Issue) *" name="pdf_issue" value={actas.pdf_issue} onChange={handleChangeActas} placeholder="Ej: Pagina legal.pdf" error={errores.pdf_issue} />

            <div className="text-xs text-gray-500 space-y-1">
              <p>Archivos: <span className="font-mono">{nombreBase}.php</span> y <span className="font-mono">{nombreBase}_articles.php</span></p>
              <p>Carpeta: <span className="font-mono">{carpeta}/</span> (portada: <span className="font-mono">Portada.jpg</span>)</p>
            </div>
          </div>
        </div>

        {/* Agregar Capítulo */}
        <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-6 rounded-lg shadow-md border-2 border-purple-200">
          <h3 className="text-xl font-bold text-gray-800 mb-4">
            {indiceEdicion !== null ? `Editando Capítulo ${indiceEdicion + 1}` : 'Agregar Capítulo'}
          </h3>

          <div className="space-y-4">
            <InputField label="Título del Capítulo *" name="titulo" value={articuloActual.titulo} onChange={handleChangeArticulo} placeholder="Ej: Digital Socio-Emotional Intelligence and Well-Being in Higher Education: Toward Society 5.0" />

            <InputField label="Autores *" name="autores" value={articuloActual.autores} onChange={handleChangeArticulo} placeholder="Ej: Ramírez-Jiménez, Armando, Agraz-López, María Celina and Macias-González, Liliana." />

            <label className="flex items-center space-x-3 cursor-pointer">
              <input
                type="checkbox"
                name="redes_sociales"
                checked={articuloActual.redes_sociales}
                onChange={handleChangeArticulo}
                className="w-5 h-5"
              />
              <span className="text-sm font-semibold text-gray-700">¿Tiene redes sociales?</span>
            </label>

            {articuloActual.redes_sociales && (
              <div className="bg-white p-4 rounded-lg border-2 border-gray-200 space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <InputField label="Enlace Facebook" name="url_facebook" value={articuloActual.url_facebook} onChange={handleChangeArticulo} placeholder="Ej: https://www.facebook.com/share/p/..." />

                  <InputField label="Enlace X" name="url_x" value={articuloActual.url_x} onChange={handleChangeArticulo} placeholder="Ej: https://x.com/RINOE_Mexico/status/..." />
                </div>

                <InputField label="DOI (PlumX)" name="doi" value={articuloActual.doi} onChange={handleChangeArticulo} placeholder="Ej: 10.35429/A.2026.3.1.15" />
              </div>
            )}

            <p className="text-xs text-gray-500">
              PDF: <span className="font-mono">{carpeta}/{carpeta}_{indiceEdicion !== null ? indiceEdicion + 1 : articulos.length + 1}.pdf</span>
            </p>

            {errores.articulo && (
              <p className="text-red-500 text-sm">{errores.articulo}</p>
            )}

            <div className="flex gap-3">
              <button
                type="button"
                onClick={guardarArticulo}
                className="flex-1 bg-purple-500 text-white py-3 rounded-lg flex items-center justify-center space-x-2 hover:bg-purple-600 font-bold"
              >
                <FaPlus />
                <span>{indiceEdicion !== null ? 'Guardar Cambios' : 'Agregar Capítulo'}</span>
              </button>
              {indiceEdicion !== null && (
                <button
                  type="button"
                  onClick={cancelarEdicion}
                  className="px-6 bg-gray-200 text-gray-700 py-3 rounded-lg hover:bg-gray-300 font-bold"
                >
                  Cancelar
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Capítulos agregados */}
        {articulos.length > 0 && (
          <div className="bg-green-50 p-6 rounded-lg shadow-md border-2 border-green-200">
            <h3 className="text-xl font-bold text-gray-800 mb-4">
              Capítulos del Acta ({articulos.length})
            </h3>
            <div className="space-y-2">
              {articulos.map((art, idx) => (
                <div key={idx} className="flex items-start justify-between p-3 bg-white rounded border">
                  <div className="flex-1">
                    <p className="font-semibold text-sm">{idx + 1}. {art.titulo}</p>
                    <p className="text-xs text-gray-600 italic">{art.autores}</p>
                    <p className="text-xs text-blue-600">
                      {carpeta}_{idx + 1}.pdf · {art.redes_sociales ? 'Con redes sociales' : 'Sin redes sociales'}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => editarArticulo(idx)}
                    className="text-blue-500 hover:text-blue-700 ml-2"
                  >
                    <FaEdit size={16} />
                  </button>
                  <button
                    type="button"
                    onClick={() => eliminarArticulo(idx)}
                    className="text-red-500 hover:text-red-700 ml-3"
                  >
                    <FaTrash size={16} />
                  </button>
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
