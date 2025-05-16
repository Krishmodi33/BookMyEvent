import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiCalendar, FiMapPin, FiUser, FiTag } from 'react-icons/fi';

const EventCard = ({ 
  event, 
  index = 0, 
  userId,
  variant = 'default', // 'default', 'compact', 'featured'
  className = '', 
}) => {
  // Ensure event has all the required properties with fallbacks
  const {
    id,
    title = 'Untitled Event',
    date = 'TBD',
    location = 'TBD',
    image = 'https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1740&q=80',
    category = 'Event',
    organizer = 'Unknown',
    description = 'No description available',
  } = event;

  // Calculate animation delay based on index for staggered animations
  const animationDelay = index * 0.1;

  // Different layouts based on variant
  if (variant === 'compact') {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: animationDelay }}
        viewport={{ once: true }}
        className={`bg-white dark:bg-neutral-800 rounded-lg shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden ${className}`}
      >
        <div className="flex flex-row h-24">
          <div className="w-24 h-full">
            <img 
              src={image} 
              alt={title} 
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex-1 p-3 flex flex-col justify-between">
            <div>
              <h3 className="text-sm font-medium line-clamp-1">{title}</h3>
              <div className="flex items-center text-xs text-neutral-500 dark:text-neutral-400 mt-1">
                <FiCalendar className="mr-1 w-3 h-3" />
                <span className="truncate">{date}</span>
              </div>
            </div>
            <Link
              to={`/event/${id}`}
              className="text-xs text-primary font-medium hover:underline"
            >
              View
            </Link>
          </div>
        </div>
      </motion.div>
    );
  }

  if (variant === 'featured') {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: animationDelay }}
        viewport={{ once: true }}
        className={`bg-white dark:bg-neutral-800 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 overflow-hidden ${className}`}
      >
        <div className="relative">
          <div className="relative h-64 overflow-hidden">
            <img 
              src={image} 
              alt={title} 
              className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
            <div className="absolute top-4 right-4 bg-white dark:bg-neutral-800 px-3 py-1 rounded-full text-xs font-medium">
              {category}
            </div>
          </div>
          
          <div className="absolute bottom-0 left-0 p-6 text-white w-full">
            <h3 className="text-xl md:text-2xl font-semibold mb-2">{title}</h3>
            <div className="flex flex-col space-y-1 mb-4">
              <div className="flex items-center text-sm text-neutral-200">
                <FiCalendar className="mr-2" />
                <span>{date}</span>
              </div>
              <div className="flex items-center text-sm text-neutral-200">
                <FiMapPin className="mr-2" />
                <span>{location}</span>
              </div>
            </div>
            <Link
              to={`/event/${id}`}
              className="inline-flex items-center justify-center bg-primary text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-primary-dark transition-colors"
            >
              View Details
            </Link>
          </div>
        </div>
      </motion.div>
    );
  }

  // Default variant
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: animationDelay }}
      viewport={{ once: true }}
      className={`bg-white dark:bg-neutral-800 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 h-full ${className}`}
    >
      <div className="relative h-48 overflow-hidden">
        <img 
          src={image} 
          alt={title} 
          className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
        />
        <div className="absolute top-3 right-3 bg-white dark:bg-neutral-800 px-3 py-1 rounded-full text-xs font-medium text-primary">
          {category}
        </div>
      </div>
      <div className="p-5">
        <h3 className="text-lg font-semibold mb-2 line-clamp-1">{title}</h3>
        <div className="space-y-2 mb-3">
          <div className="flex items-center text-sm text-neutral-600 dark:text-neutral-400">
            <FiCalendar className="mr-2 flex-shrink-0" />
            <span className="truncate">{date}</span>
          </div>
          <div className="flex items-center text-sm text-neutral-600 dark:text-neutral-400">
            <FiMapPin className="mr-2 flex-shrink-0" />
            <span className="truncate">{location}</span>
          </div>
          <div className="flex items-center text-sm text-neutral-600 dark:text-neutral-400">
            <FiUser className="mr-2 flex-shrink-0" />
            <span className="truncate">{organizer}</span>
          </div>
        </div>
        <p className="text-sm text-neutral-600 dark:text-neutral-400 line-clamp-2 mb-4">
          {description}
        </p>
        <Link
          to={`/event/${id}`}
          className="btn btn-primary w-full text-center py-2"
        >
          View Details
        </Link>
      </div>
    </motion.div>
  );
};

export default EventCard; 