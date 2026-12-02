import { FaArrowRight } from 'react-icons/fa';

import useFormErrors from '../hooks/useFormErrors';
import InputField from './common/InputField';

export default function FormRevista({ revista, onChange, onSubmit, tipoPublicacion, editorial }) {
  const { errores, validarCampo, validarFormulario } = useFormErrors();
  
  // Determinar labels según tipo de publicación
  const esAfiliaciones = tipoPublicacion === 'JOURNAL_AFILIACIONES';
  const labelNombre = esAfiliaciones ? 'País del Journal *' : 'Nombre de la Revista *';
  const placeholderNombre = esAfiliaciones 
    ? 'Ej: Bolivia, Republic of Peru, etc.' 
    : 'Ej: Journal of Information Technologies';
  
  const handleChange = (e) => {
    const { name, value } = e.target;
    onChange({ ...revista, [name]: value });
    validarCampo(name, value, name === 'año' ? 'anio' : 'texto');
  };
  
  const handleSubmit = (e) => {
    e.preventDefault();

    const esValido = validarFormulario(
      [
        { nombre: 'nombre' },
        { nombre: 'volumen' },
        { nombre: 'numero' },
        { nombre: 'año', tipo: 'anio' },
        { nombre: 'ruta_base' },
        { nombre: 'url_regresar' },
        { nombre: 'nombre_base_pdf' },
      ],
      revista
    );

    if (esValido) {
      onSubmit();
    }
  };
  
  return (
    <div className="animate-fade-in">
      <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">
        Información de la Revista
      </h2>
      
      <form onSubmit={handleSubmit} className="space-y-4">
          <InputField label={labelNombre} name="nombre" value={revista.nombre} onChange={handleChange} placeholder={placeholderNombre} error={errores.nombre} />
        
        <div className="grid grid-cols-2 gap-4">
            <InputField label="Volumen *" name="volumen" value={revista.volumen} onChange={handleChange} placeholder="Ej: 12" error={errores.volumen} />
            <InputField label="Número *" name="numero" value={revista.numero} onChange={handleChange} placeholder="Ej: 32" error={errores.numero} />
        </div>
        
          <InputField label="Año *" name="año" value={revista.año} onChange={handleChange} type="number" placeholder="Ej: 2025" error={errores.año} />
        
          <InputField label="Fecha (Opcional)" name="fecha" value={revista.fecha} onChange={handleChange} placeholder="Ej: January-December" />
        
          <InputField label="Ruta Base de Artículos *" name="ruta_base" value={revista.ruta_base} onChange={handleChange} placeholder="Ej: /2025/12/32/" error={errores.ruta_base} />
        
          <InputField label="URL Botón Regresar *" name="url_regresar" value={revista.url_regresar} onChange={handleChange} placeholder="Ej: https://ecorfan.org/journals/" error={errores.url_regresar} />
        
          <InputField label="Nombre Base para PDFs *" name="nombre_base_pdf" value={revista.nombre_base_pdf} onChange={handleChange} placeholder="Ej: JIT" error={errores.nombre_base_pdf} />
          <p className="text-xs text-gray-500 mt-1">Los PDFs se generarán como: {revista.nombre_base_pdf || 'XXX'}-01.pdf, {revista.nombre_base_pdf || 'XXX'}-02.pdf, etc.</p>
        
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
