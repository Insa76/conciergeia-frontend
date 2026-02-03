import PropTypes from 'prop-types';
import { motion } from 'framer-motion';

/**
 * AnimatedCard
 * Card animado con soporte de sombras, bordes, y animaciones personalizables.
 * - Usa framer-motion para animaciones en mount, hover y tap.
 * - Permite personalizar las clases de shadow y rounded.
 */
const AnimatedCard = ({
  children,
  className = '',
  initial = { opacity: 0, y: 20 },
  animate = { opacity: 1, y: 0 },
  hover = { scale: 1.03 },
  tap = { scale: 0.98 },
  transition = { duration: 0.4, ease: 'easeOut' },
  shadow = 'md',
  rounded = 'xl',
  ...props
}) => {
  const shadowClasses = {
    none: '',
    sm: 'shadow-sm',
    md: 'shadow-md',
    lg: 'shadow-lg',
    xl: 'shadow-xl'
  };

  const roundedClasses = {
    none: 'rounded-none',
    sm: 'rounded-sm',
    md: 'rounded-md',
    lg: 'rounded-lg',
    xl: 'rounded-xl',
    full: 'rounded-full'
  };

  return (
    <motion.div
      className={`bg-white dark:bg-dark-800 p-4 ${shadowClasses[shadow]} ${roundedClasses[rounded]} ${className}`}
      initial={initial}
      animate={animate}
      whileHover={hover}
      whileTap={tap}
      transition={transition}
      {...props}
    >
      {children}
    </motion.div>
  );
};

AnimatedCard.propTypes = {
  children: PropTypes.node.isRequired,
  className: PropTypes.string,
  initial: PropTypes.object,
  animate: PropTypes.object,
  hover: PropTypes.object,
  tap: PropTypes.object,
  transition: PropTypes.object,
  shadow: PropTypes.oneOf(['none', 'sm', 'md', 'lg', 'xl']),
  rounded: PropTypes.oneOf(['none', 'sm', 'md', 'lg', 'xl', 'full']),
};

export default AnimatedCard;