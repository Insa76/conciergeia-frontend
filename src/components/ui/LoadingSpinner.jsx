// src/components/ui/LoadingSpinner.jsx
import React from 'react';
import PropTypes from 'prop-types';
import { motion } from 'framer-motion';

export const LoadingSpinner = ({ size = "medium", color = "dark", className = "", label = "" }) => {
  // Tamaño
  const sizeClasses = {
    small: "w-8 h-8",
    medium: "w-12 h-12",
    large: "w-16 h-16"
  };

  // Color
  const fillColor = color === "light" ? "#fbbf24" : "#1e293b"; // dorado o azul noche

  return (
    <div className={`flex flex-col items-center justify-center ${className}`}>
      {/* Animación de copa llenándose */}
      <div className={`${sizeClasses[size]} relative`}>
        {/* Copa (vidrio) */}
        <svg
          viewBox="0 0 100 160"
          className="w-full h-full absolute top-0 left-0"
          fill="none"
          stroke={fillColor}
          strokeWidth="4"
        >
          <path d="M20 40 L50 10 L80 40 M20 40 L20 120 M80 40 L80 120 M15 120 L85 120" />
        </svg>

        {/* Líquido que sube (animado) */}
        <motion.div
          className="absolute bottom-0 left-[17%] right-[17%] bg-gradient-to-t from-yellow-400 to-orange-400 rounded-t-sm origin-bottom"
          initial={{ height: 0 }}
          animate={{ height: "80%" }}
          transition={{ duration: 1.5, ease: "easeInOut", repeat: Infinity, repeatType: "reverse" }}
        />
      </div>

      {/* Texto opcional */}
      {label && (
        <p className={`mt-4 text-sm font-medium ${color === "light" ? "text-white" : "text-gray-700"}`}>
          {label}
        </p>
      )}
    </div>
  );
};

LoadingSpinner.propTypes = {
  size: PropTypes.oneOf(["small", "medium", "large"]),
  color: PropTypes.oneOf(["dark", "light"]),
  className: PropTypes.string,
  label: PropTypes.string,
};

export default LoadingSpinner;