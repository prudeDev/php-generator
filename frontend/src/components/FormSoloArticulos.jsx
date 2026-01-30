import React, { useState } from "react";
import { FaArrowRight } from "react-icons/fa";

export default function FormSoloArticulos({
  soloArticulos,
  onChange,
  onSubmit,
}) {
  const [errores, setErrores] = useState({});

  const validarCampo = (nombre, valor) => {
    const nuevosErrores = { ...errores };

    if (!valor || valor.trim() === "") {
      nuevosErrores[nombre] = "Este campo es requerido";
    } else {
      delete nuevosErrores[nombre];
    }

    setErrores(nuevosErrores);
  };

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

    // Validar campos requeridos
    const camposRequeridos = ["nombre_base_pdf", "ruta_base", "numero_inicial"];
    let hayErrores = false;

    camposRequeridos.forEach((campo) => {
      if (
        !soloArticulos[campo] ||
        soloArticulos[campo].toString().trim() === ""
      ) {
        validarCampo(campo, "");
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

          <div className="space-y-3">
            <label className="flex items-center space-x-3 cursor-pointer">
              <input
                type="checkbox"
                name="incluirCrossmarkPlumX"
                checked={soloArticulos.incluirCrossmarkPlumX}
                onChange={handleChange}
                className="w-5 h-5 text-blue-600 rounded focus:ring-2 focus:ring-blue-500"
              />
              <div>
                <span className="font-medium text-gray-700">
                  Incluir Crossmark/PlumX/Redes Sociales
                </span>
                <p className="text-sm text-gray-500">
                  Agrega enlaces a Crossmark, métricas de PlumX y redes sociales
                  (Facebook y Twitter/X) en todos los artículos
                </p>
              </div>
            </label>
          </div>
        </div>

        <button
          type="submit"
          className="w-full btn-hover bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-bold py-3 px-6 rounded-lg flex items-center justify-center space-x-2"
        >
          <span>Continuar a Artículos</span>
          <FaArrowRight />
        </button>
      </form>
    </div>
  );
}
