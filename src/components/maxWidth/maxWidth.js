/**
 * Utility function to get maximum width based on screen size
 * @returns {string} Width size (sm, md, lg, xl)
 */
export const getMaxWidth = () => {
  // Get current window width
  const width = window.innerWidth;
  
  // Return appropriate size based on breakpoints
  if (width < 640) {
    return "sm"; // Small screens
  } else if (width < 768) {
    return "md"; // Medium screens
  } else if (width < 1024) {
    return "lg"; // Large screens
  } else {
    return "xl"; // Extra large screens
  }
}; 