import React from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '../../context/ThemeProvider';
import PropTypes from 'prop-types';

/**
 * Card
 * Tarjeta animada con soporte para hover y temas.
 * Props:
 *  - hoverEffect: activa/desactiva animación hover
 *  - className: clases extra
 *  - children: contenido
 */
export const Card = ({ children, className = '', hoverEffect = true }) => {
  const theme = useTheme();

  return (
    <motion.div
      className={`${theme.card} ${className}`}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={hoverEffect ? { scale: 1.02, boxShadow: '0 10px 25px -5px rgba(0,0,0,0.1)' } : {}}
      transition={{ duration: 0.3 }}
    >
      {children}
    </motion.div>
  );
};

Card.propTypes = {
  children: PropTypes.node.isRequired,
  className: PropTypes.string,
  hoverEffect: PropTypes.bool,
};

export const CardHeader = ({ children, className = "" }) => (
  <div className={`px-6 pt-6 ${className}`}>
    {children}
  </div>
);

export const CardTitle = ({ children, className = "" }) => (
  <h3 className={`text-xl font-semibold tracking-tight ${className}`}>
    {children}
  </h3>
);

export const CardContent = ({ children, className = "" }) => (
  <div className={`px-6 pb-6 ${className}`}>
    {children}
  </div>
);

export default Card;