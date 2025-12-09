import React, { useMemo } from 'react';
import { Helmet } from 'react-helmet';
import { useSearchParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useLanguage } from '@/contexts/LanguageContext';
import { getMockDestinations, getMockServices } from '@/lib/mockData';
import { MapPin, Tags, Search } from 'lucide-react';

const SearchResults = () => {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') || '';
  const { language } = useLanguage();

  const destinations = getMockDestinations();
  const services = getMockServices();

  const filteredResults = useMemo(() => {
    if (!query) return { destinations: [], services: [] };

    const lowerCaseQuery = query.toLowerCase();

    const filteredDestinations = destinations.filter(dest =>
      dest.name[language].toLowerCase().includes(lowerCaseQuery) ||
      dest.location[language].toLowerCase().includes(lowerCaseQuery) ||
      dest.description[language].toLowerCase().includes(lowerCaseQuery)
    );

    const filteredServices = services.filter(service =>
      service.name[language].toLowerCase().includes(lowerCaseQuery) ||
      service.description[language].toLowerCase().includes(lowerCaseQuery) ||
      service.category[language].toLowerCase().includes(lowerCaseQuery) ||
      service.subcategory[language].toLowerCase().includes(lowerCaseQuery) ||
      service.location[language].toLowerCase().includes(lowerCaseQuery)
    );

    return { destinations: filteredDestinations, services: filteredServices };
  }, [query, language, destinations, services]);

  const totalResults = filteredResults.destinations.length + filteredResults.services.length;

  return (
    <>
      <Helmet>
        <title>Search Results for "{query}" - Infolanka.lk</title>
        <meta name="description" content={`Search results for ${query} on Infolanka.lk`} />
      </Helmet>

      <div className="min-h-screen bg-gray-50 py-16">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1 className="text-4xl font-bold text-gray-800 mb-2">
              Search Results
            </h1>
            <p className="text-lg text-gray-600">
              {totalResults > 0
                ? `Found ${totalResults} result${totalResults > 1 ? 's' : ''} for `
                : 'No results found for '}
              <span className="font-semibold text-green-600">"{query}"</span>
            </p>
          </motion.div>

          {totalResults === 0 ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-center py-24"
            >
              <Search className="w-24 h-24 mx-auto text-gray-300 mb-6" />
              <h2 className="text-2xl font-semibold text-gray-700">Nothing Found</h2>
              <p className="text-gray-500 mt-2">Try searching for something else.</p>
            </motion.div>
          ) : (
            <div className="mt-12">
              {filteredResults.destinations.length > 0 && (
                <section className="mb-12">
                  <h2 className="text-2xl font-bold mb-6 text-gray-700">Destinations</h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                    {filteredResults.destinations.map((destination, index) => (
                      <motion.div
                        key={`dest-${destination.id}`}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.05 }}
                        whileHover={{ y: -5 }}
                      >
                        <Link
                          to={`/destinations/${destination.id}`}
                          className="group block bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 h-full"
                        >
                          <div className="relative h-56 overflow-hidden">
                            <img
                              src={destination.thumbnailImage}
                              alt={destination.name[language]}
                              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                            />
                          </div>
                          <div className="p-5">
                            <h3 className={`text-xl font-bold mb-2 group-hover:text-green-600 transition-colors ${language === 'si' ? 'sinhala-text' : language === 'ta' ? 'tamil-text' : ''}`}>
                              {destination.name[language]}
                            </h3>
                            <div className="flex items-center text-gray-600 text-sm">
                              <MapPin className="w-4 h-4 mr-1 text-green-500" />
                              <span className={language === 'si' ? 'sinhala-text' : language === 'ta' ? 'tamil-text' : ''}>
                                {destination.location[language]}
                              </span>
                            </div>
                          </div>
                        </Link>
                      </motion.div>
                    ))}
                  </div>
                </section>
              )}

              {filteredResults.services.length > 0 && (
                <section>
                  <h2 className="text-2xl font-bold mb-6 text-gray-700">Services</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                    {filteredResults.services.map((service, index) => (
                      <motion.div
                        key={`serv-${service.id}`}
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.08, duration: 0.5 }}
                        whileHover={{ scale: 1.03, boxShadow: "0 15px 30px rgba(0,0,0,0.15)" }}
                        className="group relative bg-white rounded-2xl overflow-hidden shadow-lg border border-gray-100 flex flex-col h-full"
                      >
                        <Link
                          to={`/services/${service.category.en.toLowerCase().replace(/\s+/g, '-')}/${service.id}`}
                          className="block h-full flex flex-col"
                        >
                          <div className="relative h-56 overflow-hidden">
                            <img
                              src={service.image}
                              alt={service.name[language]}
                              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 ease-in-out"
                            />
                          </div>
                          <div className="p-5 flex flex-col flex-grow">
                            <div className="text-sm text-green-600 font-semibold mb-1 flex items-center">
                              <Tags className="w-4 h-4 mr-1 opacity-70" />
                              {service.category[language]}
                            </div>
                            <h3 className={`text-xl font-bold mb-2 text-gray-800 group-hover:text-green-700 transition-colors ${language === 'si' ? 'sinhala-text' : language === 'ta' ? 'tamil-text' : ''}`}>
                              {service.name[language]}
                            </h3>
                            <div className="flex items-center text-gray-500 text-sm font-medium mt-auto pt-3 border-t border-gray-100">
                              <MapPin className="w-4 h-4 mr-1 text-blue-500" />
                              <span className={language === 'si' ? 'sinhala-text' : language === 'ta' ? 'tamil-text' : ''}>
                                {service.location[language]}
                              </span>
                            </div>
                          </div>
                        </Link>
                      </motion.div>
                    ))}
                  </div>
                </section>
              )}
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default SearchResults;