import PropTypes from 'prop-types';

/**
 * SkeletonCard
 * Card de carga animado (placeholder) para skeleton screens.
 */
const SkeletonCard = ({
  height = "h-28",
  width = "w-full",
  rounded = "rounded-xl",
  className = "",
  ...props
}) => (
  <div
    className={`bg-gray-200 dark:bg-gray-700 animate-pulse ${height} ${width} ${rounded} ${className}`}
    aria-busy="true"
    aria-label="Cargando contenido..."
    {...props}
  />
);

SkeletonCard.propTypes = {
  height: PropTypes.string,
  width: PropTypes.string,
  rounded: PropTypes.string,
  className: PropTypes.string,
};

export default SkeletonCard;