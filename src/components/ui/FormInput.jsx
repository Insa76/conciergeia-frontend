import React from 'react';
import PropTypes from 'prop-types';

/**
 * FormInput
 * Input de formulario accesible y estilizado.
 * - Muestra label, errores, y ayuda.
 * - Props para control total de clases y comportamiento.
 */
const FormInput = ({
  label,
  id,
  error,
  helperText,
  className = '',
  labelClassName = '',
  inputClassName = '',
  required = false,
  disabled = false,
  fullWidth = true,
  type = 'text',
  ...props
}) => (
  <div className={`${fullWidth ? 'w-full' : 'w-fit'} ${className}`}>
    {label && (
      <label
        htmlFor={id}
        className={`block text-sm font-medium text-gray-700 mb-1 dark:text-gray-200 ${labelClassName} ${
          disabled ? 'text-gray-400' : ''
        }`}
      >
        {label}
        {required && <span className="text-red-500 ml-1">*</span>}
      </label>
    )}
    <input
      id={id}
      type={type}
      className={`px-4 py-2 border rounded-xl focus:ring-2 focus:outline-none transition ${
        error
          ? 'border-red-500 focus:ring-red-200'
          : 'border-gray-300 focus:ring-indigo-200 focus:border-indigo-500'
      } ${
        disabled ? 'bg-gray-100 cursor-not-allowed dark:bg-dark-700' : 'bg-white dark:bg-dark-900'
      } ${fullWidth ? 'w-full' : ''} ${inputClassName}`}
      aria-invalid={!!error}
      aria-describedby={error ? `${id}-error` : helperText ? `${id}-helper` : undefined}
      disabled={disabled}
      required={required}
      {...props}
    />
    {error && (
      <p id={`${id}-error`} className="mt-1 text-sm text-red-600">
        {error}
      </p>
    )}
    {helperText && !error && (
      <p id={`${id}-helper`} className="mt-1 text-sm text-gray-500">
        {helperText}
      </p>
    )}
  </div>
);

FormInput.propTypes = {
  label: PropTypes.string,
  id: PropTypes.string.isRequired,
  error: PropTypes.string,
  helperText: PropTypes.string,
  className: PropTypes.string,
  labelClassName: PropTypes.string,
  inputClassName: PropTypes.string,
  required: PropTypes.bool,
  disabled: PropTypes.bool,
  fullWidth: PropTypes.bool,
  type: PropTypes.string,
};

export default FormInput;