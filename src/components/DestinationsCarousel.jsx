
import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const DestinationsCarousel = ({ destinations, cities, language }) => {
  const scrollRef = useRef(null);

  if (!destinations || destinations.length === 0) {
    return null;
  }

  const scroll = (direction) => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      // Calculate scroll amount based on the first card's width + gap
      const cardWidth = scrollRef.current.children[0]?.offsetWidth || 300;
      const gap = 24; // space-x-6 means 24px gap
      const scrollAmount = cardWidth + gap;
      
      const scrollTo = direction === 'left' 
        ? scrollLeft - scrollAmount
        : scrollLeft + scrollAmount;
      scrollRef.current.scrollTo({ left: scrollTo, behavior: 'smooth' });
    }
  };

  return (
    <div className="relative w-full">
      <div
        ref={scrollRef}
        className="flex space-x-6 p-4"
        style={{ overflowX: 'hidden', overflowY: 'hidden' }} /* Ensure both scrollbars are hidden */
      >
        {destinations.map((destination, index) => {
          const city = cities.find(c => c.id === destination.city_id);
          return (
            <motion.div
              key={destination.id}
              className="flex-shrink-0 w-72"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Link
                to={`/destinations/${destination.id}`}
                className="group block relative h-80 rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300"
              >
                <img
                  src={destination.image}
                  alt={destination.name?.[language]}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex flex-col justify-end p-4">
                  <h3 className={`text-white text-xl font-bold ${language === 'si' ? 'sinhala-text' : language === 'ta' ? 'tamil-text' : ''}`}>
                    {destination.name?.[language]}
                  </h3>
                  <p className="text-green-300 text-sm">{city?.name?.[language] || ''}</p>
                </div>
              </Link>
            </motion.div>
          );
        })}
      </div>
      <button
        onClick={() => scroll('left')}
        className="absolute top-1/2 left-0 transform -translate-y-1/2 z-10 bg-black/30 hover:bg-black/50 text-white p-2 rounded-full transition-colors"
        aria-label="Previous Destination"
      >
        <ChevronLeft className="h-6 w-6" />
      </button>
      <button
        onClick={() => scroll('right')}
        className="absolute top-1/2 right-0 transform -translate-y-1/2 z-10 bg-black/30 hover:bg-black/50 text-white p-2 rounded-full transition-colors"
        aria-label="Next Destination"
      >
        <ChevronRight className="h-6 w-6" />
      </button>
    </div>
  );
};

export default DestinationsCarousel;
