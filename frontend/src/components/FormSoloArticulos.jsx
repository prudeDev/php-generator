import { FaArrowRight } from "react-icons/fa";

import useFormErrors from "../hooks/useFormErrors";
import InputField from './common/InputField';

export default function FormSoloArticulos({
  soloArticulos,
  onChange,
  onSubmit,
}) {
  const { errores, validarCampo, validarFormulario } = useFormErrors();

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    const valorFinal = type === "checkbox" ? checked : value;
    onChange({ ...soloArticulos, [name]: valorFinal });

    if (type !== "checkbox") {
      validarCampo(name, value);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const esValido = validarFormulario(
      [
        { nombre: "nombre_base_pdf" },
        { nombre: "ruta_base" },
        { nombre: "numero_inicial" },
      ],
      soloArticulos
    );

    if (esValido) {
      onSubmit();
    }
  };

  return (
    <div className="animate-fade-in">
      <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">
        Configuración de Artículos
      </h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Nombre Base del PDF *
          </label>
          <input
            type="text"
            name="nombre_base_pdf"
            value={soloArticulos.nombre_base_pdf}
            onChange={handleChange}
            className={`
              w-full px-4 py-3 rounded-lg border-2 
              transition-all input-glow
              ${errores.nombre_base_pdf ? "border-red-500" : "border-gray-300"}
            `}
            placeholder="Ej: Journal_Educational_Theory_V9_N20"
          />
          {errores.nombre_base_pdf && (
            <p className="text-red-500 text-sm mt-1">
              {errores.nombre_base_pdf}
            </p>
          )}
          <p className="text-gray-500 text-sm mt-1">
            Los PDFs se nombrarán como: {soloArticulos.nombre_base_pdf || "XXX"}
            _1.pdf, {soloArticulos.nombre_base_pdf || "XXX"}_2.pdf, etc.
          </p>
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Ruta Base de los Archivos *
          </label>
          <input
            type="text"
            name="ruta_base"
            value={soloArticulos.ruta_base}
            onChange={handleChange}
            className={`
              w-full px-4 py-3 rounded-lg border-2 
              transition-all input-glow
              ${errores.ruta_base ? "border-red-500" : "border-gray-300"}
            `}
            placeholder="Ej: research_journals/Revista_de_Educacion_Tecnica/vol9num21/"
          />
          {errores.ruta_base && (
            <p className="text-red-500 text-sm mt-1">{errores.ruta_base}</p>
          )}
          <p className="text-gray-500 text-sm mt-1">
            Ruta donde se encuentran los archivos PDF
          </p>
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Número Inicial *
          </label>
          <input
            type="number"
            name="numero_inicial"
            value={soloArticulos.numero_inicial}
            onChange={handleChange}
            min="1"
            className={`
              w-full px-4 py-3 rounded-lg border-2 
              transition-all input-glow
              ${errores.numero_inicial ? "border-red-500" : "border-gray-300"}
            `}
            placeholder="Ej: 1"
          />
          {errores.numero_inicial && (
            <p className="text-red-500 text-sm mt-1">
              {errores.numero_inicial}
            </p>
          )}
          <p className="text-gray-500 text-sm mt-1">
            Los PDFs se numerarán desde este número. Ejemplo:{" "}
            {soloArticulos.nombre_base_pdf || "XXX"}_
            {soloArticulos.numero_inicial || "1"}.pdf,{" "}
            {soloArticulos.nombre_base_pdf || "XXX"}_
            {(parseInt(soloArticulos.numero_inicial) || 1) + 1}.pdf, etc.
          </p>
        </div>

        <div className="bg-gray-50 p-4 rounded-lg border-2 border-gray-200">
          <h3 className="text-lg font-semibold text-gray-700 mb-3">
            Opciones de Enlaces
          </h3>

          <form onSubmit={handleSubmit} className="space-y-4">
            <InputField label="Nombre Base del PDF *" name="nombre_base_pdf" value={soloArticulos.nombre_base_pdf} onChange={handleChange} placeholder="Ej: Journal_Educational_Theory_V9_N20" error={errores.nombre_base_pdf} />
            <p className="text-gray-500 text-sm mt-1">Los PDFs se nombrarán como: {soloArticulos.nombre_base_pdf || "XXX"}_1.pdf, {soloArticulos.nombre_base_pdf || "XXX"}_2.pdf, etc.</p>

            <InputField label="Ruta Base de los Archivos *" name="ruta_base" value={soloArticulos.ruta_base} onChange={handleChange} placeholder="Ej: research_journals/Revista_de_Educacion_Tecnica/vol9num21/" error={errores.ruta_base} />

            <InputField label="Número Inicial *" name="numero_inicial" value={soloArticulos.numero_inicial} onChange={handleChange} min={1} type="number" placeholder="Ej: 1" error={errores.numero_inicial} />
            <p className="text-gray-500 text-sm mt-1">Los PDFs se numerarán desde este número. Ejemplo: {soloArticulos.nombre_base_pdf || "XXX"}_{soloArticulos.numero_inicial || "1"}.pdf, {soloArticulos.nombre_base_pdf || "XXX"}_{(parseInt(soloArticulos.numero_inicial) || 1) + 1}.pdf, etc.</p>
              <div>
