
import React, { useMemo } from 'react';
import { Helmet } from 'react-helmet';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useLanguage } from '@/contexts/LanguageContext';
import { useSupabaseData } from '@/contexts/SupabaseContext';
import { MapPin, ArrowLeft, Loader2, Navigation } from 'lucide-react';
import { Button } from '@/components/ui/button';
import DestinationsCarousel from '@/components/DestinationsCarousel';
import DestinationGalleryCarousel from '@/components/DestinationGalleryCarousel';

const DestinationDetail = () => {
  const { id } = useParams();
  const { language } = useLanguage();
  const { destinations, districts, cities, loading } = useSupabaseData();
  
  const destination = useMemo(() => {
    return destinations.find(d => d.id.toString() === id);
  }, [destinations, id]);

  const nearbyDestinations = useMemo(() => {
    if (!destination || !destination.nearby_destination_ids || !destinations) return [];
    const nearby = destinations.filter(d => destination.nearby_destination_ids.includes(d.id) && d.id !== destination.id);
    return nearby;
  }, [destination, destinations]);

  const locationText = useMemo(() => {
    if (!destination || !districts || !cities) return '';
    const district = districts.find(p => p.id === destination.district_id);
    const city = cities.find(c => c.id === destination.city_id);

    const districtName = district ? (district.name[language] || district.name.en) : '';
    const cityName = city ? (city.name[language] || city.name.en) : '';

    return [cityName, districtName].filter(Boolean).join(', ');
  }, [destination, districts, cities, language]);

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center bg-white dark:bg-slate-950"><Loader2 className="h-16 w-16 animate-spin text-green-600" /></div>;
  }

  if (!destination) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white dark:bg-slate-950">
        <p className="text-xl text-gray-800 dark:text-gray-200">Destination not found</p>
      </div>
    );
  }

  const name = destination.name?.[language] || destination.name?.['en'] || 'Destination';
  const description = destination.description?.[language] || destination.description?.['en'] || 'No description available.';
  const gallery = destination.gallery || [];

  return (
    <>
      <Helmet>
        <title>{name} - Infolanka.lk</title>
        <meta name="description" content={description} />
      </Helmet>

      <div className="min-h-screen bg-gray-50 dark:bg-slate-900">
        <div className="relative h-[500px]">
          <img
            src={destination.image}
            alt={name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
          <div className="absolute bottom-0 left-0 right-0 p-8">
            <div className="container mx-auto">
              <Link to="/destinations">
                <Button variant="ghost" className="text-white hover:text-green-400 mb-4 bg-black/20 hover:bg-black/40">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  {language === 'en' ? 'Back to Destinations' : language === 'si' ? 'ගමනාන්ත වෙත ආපසු' : 'இடங்களுக்குத் திரும்பு'}
                </Button>
              </Link>
              <h1 className={`text-4xl md:text-6xl font-bold text-white mb-4 drop-shadow-lg ${language === 'si' ? 'sinhala-text' : language === 'ta' ? 'tamil-text' : ''}`}>
                {name}
              </h1>
              <div className="flex items-center text-white text-lg drop-shadow-md">
                <MapPin className="w-5 h-5 mr-2" />
                <span className={language === 'si' ? 'sinhala-text' : language === 'ta' ? 'tamil-text' : ''}>
                  {locationText}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="container mx-auto px-4 py-16">

          {gallery.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="mb-12"
            >
              <DestinationGalleryCarousel gallery={gallery} />
            </motion.div>
          )}

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white dark:bg-slate-800/50 rounded-lg shadow-lg p-8 mb-12 border border-gray-100 dark:border-slate-800"
          >
            <h2 className={`text-3xl font-bold mb-4 text-green-600 dark:text-green-400 ${language === 'si' ? 'sinhala-text' : language === 'ta' ? 'tamil-text' : ''}`}>
              {language === 'en' ? 'About' : language === 'si' ? 'විස්තරය' : 'பற்றி'} {name}
            </h2>
            <div className={`text-lg leading-relaxed text-gray-700 dark:text-gray-300 ${language === 'si' ? 'sinhala-text' : language === 'ta' ? 'tamil-text' : ''}`}
              dangerouslySetInnerHTML={{ __html: description }}
            />
          </motion.div>

          {nearbyDestinations.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <h2 className={`text-3xl font-bold text-center mb-8 flex items-center justify-center gap-3 text-gray-800 dark:text-gray-100 ${language === 'si' ? 'sinhala-text' : language === 'ta' ? 'tamil-text' : ''}`}>
                <Navigation />
                {language === 'en' ? 'Nearby Destinations' : language === 'si' ? 'ආසන්න ගමනාන්ත' : 'அருகிலுள்ள இடங்கள்'}
              </h2>
              <DestinationsCarousel destinations={nearbyDestinations} cities={cities} language={language} />
            </motion.div>
          )}

        </div>
      </div>
    </>
  );
};

export default DestinationDetail;
