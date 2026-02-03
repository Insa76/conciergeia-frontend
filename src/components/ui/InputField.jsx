// src/components/ui/InputField.jsx
import React from 'react';

export const InputField = ({ label, type = 'text', name, value, onChange, error, placeholder, required = false }) => {
  return (
    <div className="mb-4">
      <label className="block text-sm font-medium text-gray-300 mb-1">
        {label} {required && <span className="text-red-400">*</span>}
      </label>
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        className={`w-full px-4 py-2 bg-black/50 border rounded-lg focus:ring focus:ring-yellow-500/30 focus:border-yellow-500 transition ${
          error ? "border-red-500" : "border-gray-300 hover:border-gray-400"
        }`}
      />
      {error && <p className="text-red-400 text-xs mt-1">{error}</p>}
    </div>
  );
};

export default InputField;