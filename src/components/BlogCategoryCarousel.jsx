import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import useEmblaCarousel from 'embla-carousel-react';
import { ArrowLeft, ArrowRight } from 'lucide-react';

const BlogCategoryCarousel = ({ categories, language }) => {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    align: 'start',
    slidesToScroll: 1,
  });

  const scrollPrev = React.useCallback(() => emblaApi && emblaApi.scrollPrev(), [emblaApi]);
  const scrollNext = React.useCallback(() => emblaApi && emblaApi.scrollNext(), [emblaApi]);

  if (!categories || categories.length === 0) {
    return null;
  }

  return (
    <div className="relative">
      <div className="overflow-hidden" ref={emblaRef}>
        <div className="flex">
          {categories.map((category) => (
            <div key={category.id} className="flex-shrink-0 w-full sm:w-1/2 md:w-1/3 lg:w-1/4 p-3">
              <motion.div
                className="h-full"
                whileHover={{ y: -8 }}
              >
                <Link
                  to={`/blog/category/${category.id}`}
                  className="group block relative h-64 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300"
                >
                  <img
                    src={category.image_url || 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60'}
                    alt={category.name?.[language] || 'Category'}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex flex-col justify-end p-5">
                    <h3 className={`text-white text-xl font-bold drop-shadow-md ${language === 'si' ? 'sinhala-text' : language === 'ta' ? 'tamil-text' : ''}`}>
                      {category.name?.[language]}
                    </h3>
                  </div>
                </Link>
              </motion.div>
            </div>
          ))}
        </div>
      </div>
      <div className="absolute top-1/2 -translate-y-1/2 flex justify-between w-full px-4">
        <button onClick={scrollPrev} className="bg-white/80 dark:bg-slate-800/80 p-2 rounded-full shadow-md hover:bg-white dark:hover:bg-slate-700 transition-colors">
          <ArrowLeft className="h-6 w-6 text-gray-800 dark:text-white" />
        </button>
        <button onClick={scrollNext} className="bg-white/80 dark:bg-slate-800/80 p-2 rounded-full shadow-md hover:bg-white dark:hover:bg-slate-700 transition-colors">
          <ArrowRight className="h-6 w-6 text-gray-800 dark:text-white" />
        </button>
      </div>
    </div>
  );
};

export default BlogCategoryCarousel;