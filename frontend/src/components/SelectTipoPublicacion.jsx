import React from 'react';
import { FaBookOpen, FaUsers, FaBook, FaCheckCircle, FaBookReader, FaFileCode, FaFileAlt } from 'react-icons/fa';

// Tipos de publicación para ECORFAN
const TIPOS_ECORFAN = {
  JOURNAL_GENERAL: {
    id: 'JOURNAL_GENERAL',
    nombre: 'Journal (General)',
    color: 'from-blue-500 to-cyan-500',
    icon: FaBookOpen
  },
  JOURNAL_AFILIACIONES: {
    id: 'JOURNAL_AFILIACIONES',
    nombre: 'Journal (Afiliaciones)',
    color: 'from-purple-500 to-pink-500',
    icon: FaUsers
  },
  HANDBOOKS: {
    id: 'HANDBOOKS',
    nombre: 'Handbooks',
    color: 'from-green-500 to-emerald-500',
    icon: FaBook
  },
  SOLO_ARTICULOS: {
    id: 'SOLO_ARTICULOS',
    nombre: 'Solo Artículos',
    color: 'from-amber-500 to-orange-500',
    icon: FaFileCode
  }
};

// Tipos de publicación para RINOE
const TIPOS_RINOE = {
  JOURNAL: {
    id: 'JOURNAL',
    nombre: 'Journal',
    color: 'from-blue-500 to-cyan-500',
    icon: FaBookOpen
  },
  BOOKLET: {
    id: 'BOOKLET',
    nombre: 'Booklet',
    color: 'from-orange-500 to-red-500',
    icon: FaBookReader
  },
  ACTAS: {
    id: 'ACTAS',
    nombre: 'Actas',
    color: 'from-green-500 to-emerald-500',
    icon: FaFileAlt
  },
  SOLO_ARTICULOS: {
    id: 'SOLO_ARTICULOS',
    nombre: 'Solo Artículos',
    color: 'from-amber-500 to-orange-500',
    icon: FaFileCode
  }
};

// Tipos de publicación para MARVID
const TIPOS_MARVID = {
  BOOKLET: {
    id: 'BOOKLET',
    nombre: 'Booklet',
    color: 'from-orange-500 to-red-500',
    icon: FaBookReader
  }
};

export default function SelectTipoPublicacion({
  tipoSeleccionado,
  onSelectTipo,
  onConfirmarTipo,
  editorial  // Nueva prop para saber qué editorial está seleccionada
}) {
  // Determinar qué tipos mostrar según la editorial
  const tiposDisponibles = editorial === 'RINOE' 
    ? TIPOS_RINOE 
    : editorial === 'MARVID' 
    ? TIPOS_MARVID
    : TIPOS_ECORFAN;
  
  return (
    <div className="animate-fade-in">
      <h2 className="text-3xl font-bold text-gray-800 mb-4 text-center">
        ¿Qué vas a publicar?
      </h2>
      <p className="text-gray-600 text-center mb-6">
        Selecciona el tipo de publicación (Doble clic para continuar)
      </p>

      <div className={`grid grid-cols-1 ${
        editorial === 'RINOE' ? 'md:grid-cols-2 lg:grid-cols-4' :
        editorial === 'MARVID' ? 'md:grid-cols-1' : 
        'md:grid-cols-2 lg:grid-cols-4'
      } gap-6`}>
        {Object.values(tiposDisponibles).map((tipo) => {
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
