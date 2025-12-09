import React from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import Autoplay from 'embla-carousel-autoplay';
import { motion } from 'framer-motion';

const DestinationGalleryCarousel = ({ gallery }) => {
  const [emblaRef] = useEmblaCarousel(
    {
      loop: true,
      align: 'start',
      containScroll: 'trimSnaps'
    },
    [
      Autoplay({
        delay: 3000,
        stopOnInteraction: false,
        stopOnMouseEnter: false,
      }),
    ]
  );

  if (!gallery || gallery.length === 0) {
    return null;
  }

  return (
    <div className="w-full max-w-7xl mx-auto overflow-hidden" ref={emblaRef}>
      <div className="flex -ml-4">
        {gallery.map((image, index) => (
          <motion.div
            key={image.image_url + index}
            className="flex-[0_0_100%] sm:flex-[0_0_50%] lg:flex-[0_0_25%] pl-4"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
          >
            <div className="w-full h-64 rounded-lg overflow-hidden shadow-lg group relative">
              <img
                src={image.image_url}
                alt={`Gallery image ${index + 1}`}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
              />
              {image.link && (
                 <a
                    href={image.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center"
                    aria-label={`View more about gallery image ${index + 1}`}
                  >
                    <span className="text-white text-lg font-bold bg-black/50 px-4 py-2 rounded-md">
                      View
                    </span>
                 </a>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default DestinationGalleryCarousel;