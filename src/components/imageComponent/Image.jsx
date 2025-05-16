import React from 'react';

/**
 * Component for rendering images with fallback and optimization
 * @param {Object} props Component props
 * @param {string} props.img Image source
 * @param {string} props.alt Alternative text for the image
 * @param {string} props.className CSS classes
 * @returns {React.ReactElement} Image component
 */
export const ImageComponent = ({ img, alt = "Image", className = "", ...rest }) => {
  // Handle image loading errors
  const handleError = (e) => {
    // Set a default placeholder image on error
    e.target.src = 'https://via.placeholder.com/400x250?text=Image+Not+Available';
    e.target.alt = 'Image not available';
  };

  return (
    <img 
      src={img} 
      alt={alt}
      className={className}
      onError={handleError}
      loading="lazy" // For better performance
      {...rest}
    />
  );
}; 