// src/components/ui/ResponsiveImage.jsx
import React from 'react';
import { useState } from 'react';

const ResponsiveImage = ({ src, alt, className = "" }) => {
  const [imgSrc] = useState(src); // No necesitas fallback si ya está en public/

  return (
    <img
      src={imgSrc}
      alt={alt}
      className={`w-full h-auto max-h-96 object-cover object-center rounded-lg shadow-lg ${className}`}
      loading="lazy"
    />
  );
};

export default ResponsiveImage;