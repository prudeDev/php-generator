import { useState } from 'react';

const MENSAJE_REQUERIDO = 'Este campo es requerido';
const MENSAJE_ANIO = 'Año inválido (1900-2100)';

export default function useFormErrors() {
  const [errores, setErrores] = useState({});

  const validarCampo = (nombre, valor, tipo = 'texto') => {
    setErrores((erroresActuales) => {
      const siguientesErrores = { ...erroresActuales };

      if (!valor || valor.toString().trim() === '') {
        siguientesErrores[nombre] = MENSAJE_REQUERIDO;
        return siguientesErrores;
      }

      if (tipo === 'anio') {
        const anio = parseInt(valor, 10);
        if (Number.isNaN(anio) || anio < 1900 || anio > 2100) {
          siguientesErrores[nombre] = MENSAJE_ANIO;
          return siguientesErrores;
        }
      }

      delete siguientesErrores[nombre];
      return siguientesErrores;
    });
  };

  const validarFormulario = (campos, valores) => {
    const siguientesErrores = {};

    campos.forEach(({ nombre, tipo = 'texto' }) => {
      const valor = valores[nombre];

      if (!valor || valor.toString().trim() === '') {
        siguientesErrores[nombre] = MENSAJE_REQUERIDO;
        return;
      }

      if (tipo === 'anio') {
        const anio = parseInt(valor, 10);
        if (Number.isNaN(anio) || anio < 1900 || anio > 2100) {
          siguientesErrores[nombre] = MENSAJE_ANIO;
        }
      }
    });

    setErrores(siguientesErrores);
    return Object.keys(siguientesErrores).length === 0;
  };

  const limpiarErrores = () => {
    setErrores({});
  };

  const setError = (nombre, mensaje) => {
    setErrores((e) => ({ ...e, [nombre]: mensaje }));
  };

  const clearError = (nombre) => {
    setErrores((e) => {
      const copy = { ...e };
      delete copy[nombre];
      return copy;
    });
  };

  return {
    errores,
    validarCampo,
    validarFormulario,
    limpiarErrores,
    setError,
    clearError,
  };
}