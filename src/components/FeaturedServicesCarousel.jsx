
import React, { useCallback, useEffect } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { motion } from 'framer-motion';
import Autoplay from 'embla-carousel-autoplay';

const FeaturedServicesCarousel = ({ services, language, title }) => {
    // Autoplay is already enabled here with a delay of 5 seconds and stops on interaction.
    const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: 'start' }, [Autoplay({ delay: 5000, stopOnInteraction: true })]);

    const scrollPrev = useCallback(() => emblaApi && emblaApi.scrollPrev(), [emblaApi]);
    const scrollNext = useCallback(() => emblaApi && emblaApi.scrollNext(), [emblaApi]);
    
    if (!services || services.length === 0) {
        return null;
    }

    return (
        <div className="relative w-full mb-12">
             <div className="flex items-center justify-between mb-4">
                <h2 className="text-2xl font-bold text-gray-800 dark:text-slate-200 flex items-center">
                    <Star className="w-6 h-6 mr-3 text-yellow-400" />
                    {title}
                </h2>
                <div className="flex items-center gap-2">
                    <button
                        onClick={scrollPrev}
                        className="bg-white dark:bg-slate-800 hover:bg-gray-100 dark:hover:bg-slate-700 text-gray-700 dark:text-slate-300 p-2 rounded-full shadow-md transition-colors"
                        aria-label="Previous featured service"
                    >
                        <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button
                        onClick={scrollNext}
                        className="bg-white dark:bg-slate-800 hover:bg-gray-100 dark:hover:bg-slate-700 text-gray-700 dark:text-slate-300 p-2 rounded-full shadow-md transition-colors"
                        aria-label="Next featured service"
                    >
                        <ChevronRight className="h-5 w-5" />
                    </button>
                </div>
            </div>
            <div className="overflow-hidden" ref={emblaRef}>
                <div className="flex -ml-4">
                    {services.map((service, index) => (
                         <motion.div
                            key={service.id}
                            className="flex-[0_0_100%] sm:flex-[0_0_50%] md:flex-[0_0_33.33%] lg:flex-[0_0_25%] pl-4"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                         >
                            <Link
                                to={`/services/${service.id}`}
                                className="group block relative h-64 rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300"
                            >
                                <img
                                    src={service.image}
                                    alt={service.name?.[language]}
                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex flex-col justify-end p-4">
                                    <h3 className={`text-white text-lg font-bold ${language === 'si' ? 'sinhala-text' : language === 'ta' ? 'tamil-text' : ''}`}>
                                        {service.name?.[language]}
                                    </h3>
                                    {service.price_enabled && service.price_amount && (
                                        <p className="text-yellow-300 font-semibold text-sm">
                                            {service.price_currency} {service.price_amount}
                                        </p>
                                    )}
                                </div>
                                <div className="absolute top-2 right-2 bg-yellow-400 text-yellow-900 p-2 rounded-full">
                                    <Star className="w-4 h-4 fill-current" />
                                </div>
                            </Link>
                         </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default FeaturedServicesCarousel;
