import PropTypes from 'prop-types';

const Spinner = ({ 
  size = "md",
  color = "gray",
  className = "",
  ...props
}) => {
  const sizes = {
    sm: "h-6 w-6 border-2",
    md: "h-8 w-8 border-[3px]",
    lg: "h-10 w-10 border-4",
  };

  const colors = {
    gray: "border-gray-600",
    white: "border-white",
    blue: "border-blue-500",
    red: "border-red-500",
  };

  return (
    <div 
      className={`flex justify-center items-center ${className}`}
      role="status"
      aria-label="Loading"
      {...props}
    >
      <div 
        className={`animate-spin rounded-full ${sizes[size]} ${colors[color]} border-t-transparent`}
      />
    </div>
  );
};

Spinner.propTypes = {
  size: PropTypes.oneOf(["sm", "md", "lg"]),
  color: PropTypes.oneOf(["gray", "white", "blue", "red"]),
  className: PropTypes.string,
};

export default Spinner;