import React from 'react';
import PropTypes from 'prop-types';

/**
 * SelectField
 * Select accesible, estilizado y con ayuda/error.
 */
export const SelectField = ({
  label,
  name,
  value,
  onChange,
  options = [],
  placeholder,
  error,
  helperText,
  className = "",
  required = false,
  disabled = false,
  ...props
}) => (
  <div className={`mb-4 ${className}`}>
    {label && (
      <label htmlFor={name} className="block text-sm font-medium text-gray-300 mb-1">
        {label}
        {required && <span className="text-red-500"> *</span>}
      </label>
    )}
    <select
      id={name}
      name={name}
      value={value}
      onChange={onChange}
      disabled={disabled}
      required={required}
      className={`w-full px-4 py-2 text-gray-300 bg-black/50 border rounded-lg focus:ring focus:ring-yellow-500/30 focus:border-yellow-500 transition ${
        error ? "border-red-500" : "border-gray-300 hover:border-gray-400"
      } ${disabled ? "bg-gray-100 cursor-not-allowed" : ""}`}
      aria-invalid={!!error}
      aria-describedby={error ? `${name}-error` : helperText ? `${name}-helper` : undefined}
      {...props}
    >
      {placeholder && (
        <option value="" disabled hidden>
          {placeholder}
        </option>
      )}
      {options.map((opt) => (
        <option
          key={opt.value}
          value={opt.value}
          disabled={opt.disabled}
        >
          {opt.label}
        </option>
      ))}
    </select>
    {error && (
      <p id={`${name}-error`} className="text-red-500 text-xs mt-1">
        {error}
      </p>
    )}
    {helperText && !error && (
      <p id={`${name}-helper`} className="text-gray-500 text-xs mt-1">{helperText}</p>
    )}
  </div>
);

SelectField.propTypes = {
  label: PropTypes.string,
  name: PropTypes.string.isRequired,
  value: PropTypes.any.isRequired,
  onChange: PropTypes.func.isRequired,
  options: PropTypes.arrayOf(
    PropTypes.shape({
      value: PropTypes.any.isRequired,
      label: PropTypes.string.isRequired,
      disabled: PropTypes.bool,
    })
  ),
  placeholder: PropTypes.string,
  error: PropTypes.string,
  helperText: PropTypes.string,
  className: PropTypes.string,
  required: PropTypes.bool,
  disabled: PropTypes.bool,
};

export default SelectField;