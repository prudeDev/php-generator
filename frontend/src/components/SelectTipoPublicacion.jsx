import React from 'react';
import { FaBookOpen, FaUsers, FaBook, FaCheckCircle } from 'react-icons/fa';

const TIPOS_PUBLICACION = {
  JOURNAL_GENERAL: {
    id: 'JOURNAL_GENERAL',
    nombre: 'Journal (General)',
    descripcion: 'Publicación estándar de revista académica',
    color: 'from-blue-500 to-cyan-500',
    icon: FaBookOpen
  },
  JOURNAL_AFILIACIONES: {
    id: 'JOURNAL_AFILIACIONES',
    nombre: 'Journal (Afiliaciones)',
    descripcion: 'Revista con afiliaciones institucionales',
    color: 'from-purple-500 to-pink-500',
    icon: FaUsers
  },
  HANDBOOKS: {
    id: 'HANDBOOKS',
    nombre: 'Handbooks',
    descripcion: 'Manual o guía académica',
    color: 'from-green-500 to-emerald-500',
    icon: FaBook
  }
};

export default function SelectTipoPublicacion({
  tipoSeleccionado,
  onSelectTipo,
  onConfirmarTipo,
}) {
  return (
    <div className="animate-fade-in">
      <h2 className="text-3xl font-bold text-gray-800 mb-4 text-center">
        ¿Qué vas a publicar?
      </h2>
      <p className="text-gray-600 text-center mb-6">
        Selecciona el tipo de publicación (Doble clic para continuar)
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {Object.values(TIPOS_PUBLICACION).map((tipo) => {
          const Icon = tipo.icon;
          const isSelected = tipoSeleccionado === tipo.id;

          return (
            <div
              key={tipo.id}
              onClick={() => onSelectTipo(tipo.id)}
              onDoubleClick={onConfirmarTipo}
              className={`
                card-hover cursor-pointer p-6 rounded-xl border-2 transition-all
                ${
                  isSelected
                    ? "border-green-500 bg-green-50 shadow-xl"
                    : "border-gray-200 bg-white hover:border-gray-300"
                }
              `}
            >
              <div className="flex flex-col items-center text-center space-y-4">
                <div
                  className={`
                    p-4 rounded-lg bg-gradient-to-br ${tipo.color} text-white
                  `}
                >
                  <Icon size={32} />
                </div>

                <div>
                  <h3 className="text-xl font-bold text-gray-800">
                    {tipo.nombre}
                  </h3>
                  <p className="text-sm text-gray-600 mt-2">
                    {tipo.descripcion}
                  </p>
                </div>

                {isSelected && (
                  <FaCheckCircle
                    className="text-green-500 animate-pulse"
                    size={24}
                  />
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
