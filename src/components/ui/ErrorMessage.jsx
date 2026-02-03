import React from 'react';
import PropTypes from 'prop-types';
import { ExclamationCircleIcon } from '@heroicons/react/24/outline';

/**
 * ErrorMessage
 * Muestra un mensaje de error y botón de retry opcional.
 */
export const ErrorMessage = ({
  message,
  onRetry,
  className = ''
}) => (
  <div className={`bg-red-50 border-l-4 border-red-400 p-4 ${className}`}>
    <div className="flex items-center">
      <ExclamationCircleIcon className="h-5 w-5 text-red-400 mr-3" />
      <div>
        <p className="text-sm text-red-700">{message}</p>
        {onRetry && (
          <button
            type="button"
            onClick={onRetry}
            className="mt-2 text-sm text-red-600 hover:text-red-500 font-medium"
          >
            Reintentar
          </button>
        )}
      </div>
    </div>
  </div>
);

ErrorMessage.propTypes = {
  message: PropTypes.string.isRequired,
  onRetry: PropTypes.func,
  className: PropTypes.string,
};

export default ErrorMessage;