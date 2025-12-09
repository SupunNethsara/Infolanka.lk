import React, { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '@/contexts/LanguageContext';
import useEmblaCarousel from 'embla-carousel-react';

const HeroCarousel = ({ banners }) => {
  const { language, getTranslation } = useLanguage();
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: 'start' });
  const [selectedIndex, setSelectedIndex] = useState(0);

  const welcomeSlide = {
    id: 'welcome',
    image_url: 'https://images.unsplash.com/photo-1695205413139-154c0e53e468',
    title: {
        en: getTranslation('home.welcome', 'en'),
        si: getTranslation('home.welcome', 'si'),
        ta: getTranslation('home.welcome', 'ta'),
    },
    subtitle: {
        en: getTranslation('home.findTravel', 'en'),
        si: getTranslation('home.findTravel', 'si'),
        ta: getTranslation('home.findTravel', 'ta'),
    },
    isWelcome: true,
  };

  const allSlides = [welcomeSlide, ...banners];

  const scrollPrev = useCallback(() => emblaApi && emblaApi.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi && emblaApi.scrollNext(), [emblaApi]);
  const scrollTo = useCallback((index) => emblaApi && emblaApi.scrollTo(index), [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    const onSelect = () => {
      setSelectedIndex(emblaApi.selectedScrollSnap());
    };
    emblaApi.on('select', onSelect);
    onSelect(); // Set initial selected index
    
    const interval = setInterval(() => {
        if (emblaApi) emblaApi.scrollNext();
    }, 5000);
    return () => {
        clearInterval(interval);
        emblaApi.off('select', onSelect);
    }
  }, [emblaApi]);
  
  return (
    <div className="relative w-full h-[60vh] md:h-[85vh] overflow-hidden" ref={emblaRef}>
        <div className="flex h-full">
            {allSlides.map((slide, index) => (
                <div key={slide.id || index} className="flex-[0_0_100%] relative h-full w-full">
                    <img
                        src={slide.image_url}
                        alt={slide.title[language] || slide.title.en}
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent" />
                    
                    <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white p-4">
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: selectedIndex === index ? 1 : 0, y: selectedIndex === index ? 0 : 30 }}
                            transition={{ duration: 0.8, delay: selectedIndex === index ? 0.3 : 0 }}
                        >
                            <h1 className={`text-4xl sm:text-6xl md:text-8xl font-extrabold mb-4 drop-shadow-2xl ${language === 'si' ? 'sinhala-text' : language === 'ta' ? 'tamil-text' : ''}`}>
                                {slide.title[language] || slide.title.en}
                            </h1>
                            {slide.subtitle && (
                                <p className={`text-lg md:text-2xl max-w-3xl mx-auto drop-shadow-lg ${language === 'si' ? 'sinhala-text' : language === 'ta' ? 'tamil-text' : ''}`}>
                                    {slide.subtitle[language] || slide.subtitle.en}
                                </p>
                            )}
                            {!slide.isWelcome && slide.link && (
                                <div className="mt-8">
                                    <Link to={slide.link}>
                                        <button className="bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-8 rounded-full transition-transform transform hover:scale-105">
                                            Learn More
                                        </button>
                                    </Link>
                                </div>
                            )}
                        </motion.div>
                    </div>
                </div>
            ))}
        </div>

      <div className="absolute top-1/2 left-4 transform -translate-y-1/2 z-10">
        <button
          onClick={scrollPrev}
          className="bg-black/30 hover:bg-black/50 text-white p-2 rounded-full transition-colors"
          aria-label="Previous slide"
        >
          <ChevronLeft className="h-8 w-8" />
        </button>
      </div>
      <div className="absolute top-1/2 right-4 transform -translate-y-1/2 z-10">
        <button
          onClick={scrollNext}
          className="bg-black/30 hover:bg-black/50 text-white p-2 rounded-full transition-colors"
          aria-label="Next slide"
        >
          <ChevronRight className="h-8 w-8" />
        </button>
      </div>

      <div className="absolute bottom-5 left-1/2 -translate-x-1/2 z-10 flex space-x-2">
        {allSlides.map((_, i) => (
          <button
            key={i}
            onClick={() => scrollTo(i)}
            className={`w-3 h-3 rounded-full cursor-pointer transition-colors ${
              i === selectedIndex ? 'bg-white' : 'bg-white/50'
            }`}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>
    </div>
  );
};

export default HeroCarousel;