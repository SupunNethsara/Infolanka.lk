import React, { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import useEmblaCarousel from 'embla-carousel-react';

const PageBannerCarousel = ({ banners, language }) => {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: 'start' });
  const [selectedIndex, setSelectedIndex] = useState(0);

  const scrollTo = useCallback((index) => emblaApi && emblaApi.scrollTo(index), [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    
    const onSelect = () => {
      setSelectedIndex(emblaApi.selectedScrollSnap());
    };
    emblaApi.on('select', onSelect);
    onSelect();
    
    const interval = setInterval(() => {
        if (emblaApi) emblaApi.scrollNext();
    }, 5000);
    
    return () => {
        clearInterval(interval);
        emblaApi.off('select', onSelect);
    }
  }, [emblaApi]);

  if (!banners || banners.length === 0) {
    return null;
  }
  
  return (
    <div className="relative w-full overflow-hidden mb-12 group rounded-2xl shadow-lg dark:shadow-black/30">
      <div className="overflow-hidden" ref={emblaRef}>
        <div className="flex">
            {banners.map((banner, index) => (
              <div key={index} className="flex-[0_0_100%] relative min-w-0">
                <a
                  href={banner.link || '#'}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block"
                >
                  <img
                    src={banner.image_url}
                    alt={banner.title?.[language] || 'Banner'}
                    className="w-full h-auto object-contain rounded-2xl"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent rounded-2xl"></div>
                   <div className="absolute bottom-0 left-0 p-6">
                     <motion.h3 
                        key={index}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: selectedIndex === index ? 1 : 0.5, y: selectedIndex === index ? 0 : 10 }}
                        className={`text-2xl font-bold text-white shadow-md ${language === 'si' ? 'sinhala-text' : language === 'ta' ? 'tamil-text' : ''}`}
                     >
                       {banner.title?.[language]}
                     </motion.h3>
                  </div>
                </a>
              </div>
            ))}
        </div>
      </div>
      
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex space-x-2">
        {banners.map((_, index) => (
          <button
            key={index}
            onClick={() => scrollTo(index)}
            className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
              selectedIndex === index ? 'bg-white scale-125' : 'bg-white/50 hover:bg-white/80'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
};

export default PageBannerCarousel;