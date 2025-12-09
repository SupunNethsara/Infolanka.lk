
import React, { useMemo } from 'react';
import { Helmet } from 'react-helmet';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MapPin, ArrowLeft, Phone, Facebook, Instagram, Twitter, Youtube, Tag, Star } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useSupabaseData } from '@/contexts/SupabaseContext';
import { Button } from '@/components/ui/button';
import { Loader2 } from 'lucide-react';

const WhatsAppIcon = ({ className }) => (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
    </svg>
);

const ServiceDetail = () => {
  const { id } = useParams();
  const { language } = useLanguage();
  const { services, loading, districts, cities } = useSupabaseData();

  const service = services.find(s => s.id.toString() === id);

  const locationText = useMemo(() => {
    if (!service || !districts || !cities) return '';
    if (service.is_all_districts) {
        return language === 'en' ? 'All Districts' : language === 'si' ? 'සියලුම දිස්ත්‍රික්ක' : 'அனைத்து மாவட்டங்கள்';
    }
    if (service.city_ids && service.city_ids.length > 0) {
        return service.city_ids.map(id => cities.find(c => c.id === id)?.name[language]).filter(Boolean).join(', ');
    }
    if (service.district_id) {
        return districts.find(p => p.id === service.district_id)?.name[language] || '';
    }
    return '';
  }, [service, language, districts, cities]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-slate-950">
        <Loader2 className="h-16 w-16 animate-spin text-green-600" />
      </div>
    );
  }

  if (!service) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-slate-950">
        <p className="text-xl text-gray-800 dark:text-slate-200">Service not found</p>
      </div>
    );
  }

  const socialIcons = {
    facebook: <Facebook className="w-6 h-6" />,
    instagram: <Instagram className="w-6 h-6" />,
    twitter: <Twitter className="w-6 h-6" />,
    youtube: <Youtube className="w-6 h-6" />,
    whatsapp: <WhatsAppIcon className="w-6 h-6" />,
  };
  
  const getTranslation = (field) => {
    if (!field) return '';
    return field[language] || field.en || '';
  };

  return (
    <>
      <Helmet>
        <title>{getTranslation(service.name)} - Infolanka.lk</title>
        <meta name="description" content={getTranslation(service.description)} />
      </Helmet>

      <div className="min-h-screen bg-gray-50 dark:bg-slate-950">
        <div className="relative h-[300px] md:h-[400px]">
          {service.is_featured && (
            <div className="absolute top-4 right-4 z-10 bg-yellow-400 text-yellow-900 px-4 py-2 rounded-full flex items-center gap-2 font-semibold shadow-lg">
                <Star className="w-5 h-5 fill-current" />
                Featured
            </div>
          )}
          <img
            src={service.image}
            alt={getTranslation(service.name)}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
          <div className="absolute bottom-0 left-0 right-0 p-4 md:p-8">
            <div className="container mx-auto">
              <Link to="/services">
                <Button variant="ghost" className="bg-black/20 text-white hover:bg-white/10 hover:text-green-300 mb-4 backdrop-blur-sm">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  {language === 'en' ? 'Back to Services' : language === 'si' ? 'සේවා වෙත ආපසු' : 'சேவைகளுக்குத் திரும்பு'}
                </Button>
              </Link>
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <span className="bg-green-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
                  {getTranslation(service.category)}
                </span>
                <span className="bg-white text-green-600 px-3 py-1 rounded-full text-sm font-semibold">
                  {getTranslation(service.subcategory)}
                </span>
              </div>
              <h1 className={`text-4xl md:text-5xl font-bold text-white mb-4 ${language === 'si' ? 'sinhala-text' : language === 'ta' ? 'tamil-text' : ''}`}>
                {getTranslation(service.name)}
              </h1>
              <div className="flex items-center text-white text-lg">
                <MapPin className="w-5 h-5 mr-2 flex-shrink-0" />
                <span className={`break-words ${language === 'si' ? 'sinhala-text' : language === 'ta' ? 'tamil-text' : ''}`}>
                  {locationText}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="container mx-auto px-4 py-12 md:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="lg:col-span-2 bg-white dark:bg-slate-900 rounded-xl shadow-lg dark:shadow-black/20 p-6 md:p-8"
            >
              <h2 className={`text-2xl font-bold mb-4 text-green-600 dark:text-green-400 ${language === 'si' ? 'sinhala-text' : language === 'ta' ? 'tamil-text' : ''}`}>
                {language === 'en' ? 'About This Service' : language === 'si' ? 'මෙම සේවාව ගැන' : 'இந்த சேவை பற்றி'}
              </h2>
              <div 
                className={`text-lg leading-relaxed prose dark:prose-invert max-w-none ${language === 'si' ? 'sinhala-text' : language === 'ta' ? 'tamil-text' : ''}`}
                dangerouslySetInnerHTML={{ __html: getTranslation(service.description) }}
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="space-y-6"
            >
                {service.price_enabled && service.price_amount && (
                  <div className="bg-white dark:bg-slate-900 rounded-xl shadow-lg dark:shadow-black/20 p-6">
                    <h3 className="text-xl font-bold mb-4 text-gray-800 dark:text-slate-200 flex items-center gap-2">
                      <Tag className="w-5 h-5 text-green-500" />
                      Pricing
                    </h3>
                    <p className="text-3xl font-bold text-center text-green-600 dark:text-green-400">
                      {service.price_currency} {Number(service.price_amount).toLocaleString()}
                    </p>
                  </div>
                )}
              <div className="bg-white dark:bg-slate-900 rounded-xl shadow-lg dark:shadow-black/20 p-6">
                <h3 className="text-xl font-bold mb-4 text-gray-800 dark:text-slate-200">
                  {language === 'en' ? 'Contact Us' : language === 'si' ? 'අපව අමතන්න' : 'எங்களை தொடர்பு கொள்ள'}
                </h3>
                <div className="space-y-3">
                  {service.phone && (
                    <a href={`tel:${service.phone}`} className="w-full">
                      <Button className="w-full h-12 bg-blue-500 hover:bg-blue-600 text-white text-lg">
                        <Phone className="w-5 h-5 mr-3" />
                        {language === 'en' ? 'Call Now' : language === 'si' ? 'දැන් අමතන්න' : 'இப்போது அழைக்கவும்'}
                      </Button>
                    </a>
                  )}
                  {service.whatsapp && (
                    <a href={`https://wa.me/${service.whatsapp.replace(/\D/g, '')}`} target="_blank" rel="noopener noreferrer" className="w-full">
                      <Button className="w-full h-12 bg-green-500 hover:bg-green-600 text-white text-lg">
                        <WhatsAppIcon className="w-5 h-5 mr-3" />
                        WhatsApp
                      </Button>
                    </a>
                  )}
                </div>
              </div>
              
              {service.social_media && Object.values(service.social_media).some(link => link) && (
                <div className="bg-white dark:bg-slate-900 rounded-xl shadow-lg dark:shadow-black/20 p-6">
                  <h3 className="text-xl font-bold mb-4 text-gray-800 dark:text-slate-200">
                    {language === 'en' ? 'Follow Us' : language === 'si' ? 'අපව අනුගමනය කරන්න' : 'எங்களை பின்தொடரவும்'}
                  </h3>
                  <div className="flex items-center justify-center space-x-6">
                    {Object.entries(service.social_media).map(([platform, link]) => (
                      link && socialIcons[platform] && (
                        <a
                          key={platform}
                          href={link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-gray-500 hover:text-green-600 dark:text-slate-400 dark:hover:text-green-400 transition-transform hover:scale-125"
                          aria-label={`Visit our ${platform} page`}
                        >
                          {socialIcons[platform]}
                        </a>
                      )
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ServiceDetail;
