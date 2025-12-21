import React from "react";
import { FaNewspaper, FaCheckCircle } from "react-icons/fa";
import { IoLibrary } from "react-icons/io5";

const EDITORIALES_CONFIG = {
  ECORFAN: {
    nombre: "ECORFAN",
    color: "from-blue-500 to-cyan-500",
    bgColor: "bg-blue-50",
    borderColor: "border-blue-500",
    icon: FaNewspaper,
  },
  RINOE: {
    nombre: "RINOE",
    color: "from-green-500 to-emerald-500",
    bgColor: "bg-green-50",
    borderColor: "border-green-500",
    icon: IoLibrary,
  },
  PIREQA: {
    nombre: "PIREQA",
    color: "from-purple-500 to-violet-500",
    bgColor: "bg-purple-50",
    borderColor: "border-purple-500",
    icon: FaNewspaper,
  },
  MAVERIK: {
    nombre: "MAVERIK",
    color: "from-orange-500 to-amber-500",
    bgColor: "bg-orange-50",
    borderColor: "border-orange-500",
    icon: FaNewspaper,
  },
};

export default function SelectEditorial({
  editorialSeleccionada,
  onSelectEditorial,
  onConfirmarEditorial,
}) {
  return (
    <div className="animate-fade-in">
      <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">
        Selecciona la Editorial (Doble clic para continuar)
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {Object.entries(EDITORIALES_CONFIG).map(([key, config]) => {
          const Icon = config.icon;
          const isSelected = editorialSeleccionada === key;

          return (
            <div
              key={key}
              onClick={() => onSelectEditorial(key)}
              onDoubleClick={onConfirmarEditorial}
              className={`
                card-hover cursor-pointer p-6 rounded-xl border-2 transition-all
                ${
                  isSelected
                    ? "border-green-500 bg-green-50 shadow-xl"
                    : "border-gray-200 bg-white hover:border-gray-300"
                }
              `}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div
                    className={`
                    p-4 rounded-lg bg-gradient-to-br ${config.color} text-white
                  `}
                  >
                    <Icon size={32} />
                  </div>

                  <div>
                    <h3 className="text-2xl font-bold text-gray-800">
                      {config.nombre}
                    </h3>
                    <p className="text-sm text-gray-600">
                      {key === "ECORFAN" && "Revista de Investigación"}
                      {key === "RINOE" && "Red Iberoamericana de Innovación"}
                      {key === "PIREQA" && "Publicaciones Académicas"}
                      {key === "MAVERIK" && "Editorial Científica"}
                    </p>
                  </div>
                </div>

                {isSelected && (
                  <FaCheckCircle
                    className="text-green-500 animate-pulse"
                    size={28}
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
