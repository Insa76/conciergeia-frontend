// src/components/settings/AppSettings.jsx
import React, { useContext, useState } from "react";


export const AppSettings = () => {
  const { theme, toggleTheme } = useTheme();
  const [language, setLanguage] = useState("es");

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-yellow-400">
        Configuración de la Aplicación
      </h2>
      <p className="text-gray-300 mb-6">Configuración del sistema del hotel.</p>

      {/* Tema */}
      <div className="bg-black/60 backdrop-blur-sm p-4 rounded-lg border border-yellow-500/30">
        <h3 className="text-lg font-semibold text-white mb-3">Tema</h3>
        <div className="flex items-center gap-4">
          <span className="text-gray-300">Claro</span>
          <button
            type="button"
            onClick={toggleTheme}
            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-yellow-500 ${
              theme === "dark" ? "bg-yellow-600" : "bg-gray-600"
            }`}
          >
            <span
              className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                theme === "dark" ? "translate-x-6" : "translate-x-1"
              }`}
            />
          </button>
          <span className="text-gray-300">Oscuro</span>
        </div>
      </div>
    </div>
  );
};

export default AppSettings;
