import React from 'react';
import { Link } from "react-router-dom";

const NotFound = () => (
  <div className="min-h-screen flex flex-col items-center justify-center text-center bg-gray-50">
    <h1 className="text-4xl font-bold text-blue-700 mb-4">404</h1>
    <h2 className="text-2xl font-medium text-gray-700 mb-2">Página no encontrada</h2>
    <p className="text-gray-500 mb-6">La página que buscas no existe o fue movida.</p>
    <Link
      to="/"
      className="px-5 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
    >
      Ir al inicio
    </Link>
  </div>
);

export default NotFound;