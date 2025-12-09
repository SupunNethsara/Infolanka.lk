
import React, { useMemo } from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MapPin } from 'lucide-react';
import { useSupabaseData } from '@/contexts/SupabaseContext';
import { useLanguage } from '@/contexts/LanguageContext';
import HorizontalLoader from '@/components/HorizontalLoader';

const DestinationCard = ({ destination, language }) => {
    const { districts, cities } = useSupabaseData();

    const locationName = useMemo(() => {
        const city = cities.find(c => c.id === destination.city_id);
        const district = districts.find(d => d.id === destination.district_id);
        
        const cityName = city?.name?.[language] || city?.name?.en;
        const districtName = district?.name?.[language] || district?.name?.en;
        
        if (cityName && districtName) {
            return `${cityName}, ${districtName}`;
        }
        return districtName || cityName || "Sri Lanka";

    }, [destination, language, districts, cities]);

    return (
        <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="group relative overflow-hidden rounded-xl shadow-lg hover:shadow-2xl transition-shadow duration-300"
        >
            <Link to={`/destinations/${destination.id}`}>
                <img
                    src={destination.image}
                    alt={destination.name?.[language]}
                    className="w-full h-80 object-cover transform group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                <div className="absolute bottom-0 left-0 p-6 text-white">
                    <h3 className={`text-2xl font-bold ${language === 'si' ? 'sinhala-text' : language === 'ta' ? 'tamil-text' : ''}`}>
                        {destination.name?.[language]}
                    </h3>
                    <div className="flex items-center mt-2 opacity-80 group-hover:opacity-100 transition-opacity">
                        <MapPin className="h-4 w-4 mr-1" />
                        <p className={`text-sm ${language === 'si' ? 'sinhala-text' : language === 'ta' ? 'tamil-text' : ''}`}>{locationName}</p>
                    </div>
                </div>
            </Link>
        </motion.div>
    );
};

const Destinations = () => {
    const { destinations, loading } = useSupabaseData();
    const { language, translations } = useLanguage();
    
    const pageTitle = translations['destinations.title'] || 'Destinations';
    const pageDescription = translations['destinations.description'] || 'Discover the most beautiful and exciting destinations in Sri Lanka.';
    
    const featuredDestinations = useMemo(() => destinations.filter(d => d.is_featured), [destinations]);
    const otherDestinations = useMemo(() => destinations.filter(d => !d.is_featured), [destinations]);

    if (loading) {
        return <HorizontalLoader />;
    }
    
    return (
        <>
            <Helmet>
                <title>{pageTitle} - Infolanka</title>
                <meta name="description" content={pageDescription} />
            </Helmet>
            <div className="bg-gray-50 dark:bg-slate-900">
                <div className="container mx-auto px-4 py-16">
                    <motion.div 
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        className="text-center mb-12"
                    >
                        <h1 className={`text-4xl md:text-5xl font-extrabold text-green-700 dark:text-green-400 ${language === 'si' ? 'sinhala-text' : language === 'ta' ? 'tamil-text' : ''}`}>
                           {pageTitle}
                        </h1>
                        <p className={`mt-4 text-lg text-gray-600 dark:text-slate-300 max-w-2xl mx-auto ${language === 'si' ? 'sinhala-text' : language === 'ta' ? 'tamil-text' : ''}`}>
                            {pageDescription}
                        </p>
                    </motion.div>

                    {featuredDestinations.length > 0 && (
                        <div className="mb-16">
                            <h2 className={`text-3xl font-bold text-gray-800 dark:text-slate-200 mb-8 text-center ${language === 'si' ? 'sinhala-text' : language === 'ta' ? 'tamil-text' : ''}`}>
                               {translations['destinations.featured_title'] || 'Featured Destinations'}
                            </h2>
                            <div className="grid md:grid-cols-2 gap-8">
                                {featuredDestinations.map(dest => (
                                    <DestinationCard key={dest.id} destination={dest} language={language} />
                                ))}
                            </div>
                        </div>
                    )}
                    
                    <div>
                         <h2 className={`text-3xl font-bold text-gray-800 dark:text-slate-200 mb-8 text-center ${language === 'si' ? 'sinhala-text' : language === 'ta' ? 'tamil-text' : ''}`}>
                             {translations['destinations.all_title'] || 'All Destinations'}
                        </h2>
                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {otherDestinations.map(dest => (
                                <DestinationCard key={dest.id} destination={dest} language={language} />
                            ))}
                        </div>
                    </div>

                </div>
            </div>
        </>
    );
};

export default Destinations;
