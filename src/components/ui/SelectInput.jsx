import React from 'react';
import PropTypes from 'prop-types';
import { useState, useEffect } from 'react';

/**
 * SelectInput
 * Combobox accesible y estilizado.
 * - Muestra label, errores y ayuda.
 * - Permite opciones deshabilitadas.
 */
const SelectInput = ({
  label,
  id,
  error,
  options = [],
  value,
  onChange,
  className = '',
  labelClassName = '',
  selectClassName = '',
  required = false,
  disabled = false,
  placeholder = 'Selecciona una opción',
  helpText = '',
  ...props
}) => {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  return (
    <div className={`mb-4 ${className}`}>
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
      <select
        id={id}
        value={value}
        onChange={onChange}
        disabled={disabled}
        required={required}
        className={`w-full px-4 py-2 border rounded-xl focus:ring-2 focus:outline-none transition appearance-none ${
          error
            ? 'border-red-500 focus:ring-red-200'
            : 'border-gray-300 focus:ring-indigo-200 focus:border-indigo-500'
        } ${
          disabled ? 'bg-gray-100 cursor-not-allowed dark:bg-dark-700' : 'bg-white dark:bg-dark-900'
        } ${selectClassName}`}
        aria-invalid={!!error}
        aria-describedby={
          error ? `${id}-error` : helpText ? `${id}-help` : undefined
        }
        {...props}
      >
        {/* Placeholder option */}
        {placeholder && (
          <option value="" disabled hidden>
            {placeholder}
          </option>
        )}
        {/* Options */}
        {options.map((option) => (
          <option
            key={option.value}
            value={option.value}
            disabled={option.disabled}
            className={option.disabled ? 'text-gray-400' : ''}
          >
            {option.label}
          </option>
        ))}
      </select>
      {/* Error and Help Text */}
      {error && (
        <p id={`${id}-error`} className="mt-1 text-sm text-red-600">
          {error}
        </p>
      )}
      {helpText && !error && (
        <p id={`${id}-help`} className="mt-1 text-sm text-gray-500">
          {helpText}
        </p>
      )}
    </div>
  );
};

SelectInput.propTypes = {
  label: PropTypes.string,
  id: PropTypes.string.isRequired,
  error: PropTypes.string,
  options: PropTypes.arrayOf(
    PropTypes.shape({
      value: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
      label: PropTypes.string.isRequired,
      disabled: PropTypes.bool,
    })
  ),
  value: PropTypes.any,
  onChange: PropTypes.func,
  className: PropTypes.string,
  labelClassName: PropTypes.string,
  selectClassName: PropTypes.string,
  required: PropTypes.bool,
  disabled: PropTypes.bool,
  placeholder: PropTypes.string,
  helpText: PropTypes.string,
};

SelectInput.defaultProps = {
  options: [],
  required: false,
  disabled: false,
};

export default SelectInput;