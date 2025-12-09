
import React, { useState, useMemo, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, MapPin, Tags, Building, Phone, Facebook, Instagram, ArrowRight, ChevronRight, Globe, Star } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useSupabaseData } from '@/contexts/SupabaseContext';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import HorizontalLoader from '@/components/HorizontalLoader';
import PageBannerCarousel from '@/components/PageBannerCarousel';
import FeaturedServicesCarousel from '@/components/FeaturedServicesCarousel';

const useQuery = () => {
    return new URLSearchParams(useLocation().search);
}

const TikTokIcon = ({ className }) => (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
    </svg>
);

const WhatsAppIcon = ({ className }) => (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
    </svg>
);

const ServiceCard = ({ service, language }) => {
    const plainDescription = (htmlString) => {
        if (!htmlString) return '';
        const div = document.createElement("div");
        div.innerHTML = htmlString;
        return div.textContent || div.innerText || "";
    }

    const socialPlatforms = [
        {
            key: 'phone',
            icon: '/Images/phone-call.png',
            link: service.phone ? `tel:${service.phone}` : null
        },
        {
            key: 'whatsapp',
            icon: '/Images/whatsapp.png',
            link: service.whatsapp ? `https://wa.me/${service.whatsapp.replace(/\D/g, '')}` : null
        },
        {
            key: 'facebook',
            icon: '/Images/communication.png',
            link: service.social_media?.facebook
        },
        {
            key: 'instagram',
            icon: '/Images/instagram.png',
            link: service.social_media?.instagram
        },
        {
            key: 'tiktok',
            icon: '/Images/tiktok.png',
            link: service.social_media?.tiktok
        },
        {
            key: 'youtube',
            icon: '/Images/youtube.png',
            link: service.social_media?.youtube
        },
        {
            key: 'web',
            icon: '/Images/wwebicon.png',
            link: service.social_media?.web
        }
    ];

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="bg-white dark:bg-slate-800 rounded-xl shadow-md dark:shadow-black/20 overflow-hidden border border-gray-100 dark:border-slate-700 flex flex-col text-center"
        >
            <div className='p-4 space-y-2 flex-grow'>
                {service.is_featured && <div className="flex justify-center mb-2"><Star className="w-5 h-5 text-yellow-400 fill-current" /></div>}
                <Link to={`/services/${service.id}`}>
                    <h3 className={`font-bold text-xl mb-1 text-red-600 truncate ${language === 'si' ? 'sinhala-text' : language === 'ta' ? 'tamil-text' : ''}`}>{service.name?.[language]}</h3>
                </Link>
                <p className={`text-gray-500 dark:text-slate-400 text-sm line-clamp-2 ${language === 'si' ? 'sinhala-text' : language === 'ta' ? 'tamil-text' : ''}`}>
                    {plainDescription(service.description?.[language])}
                </p>
                {service.price_enabled && service.price_amount && (
                    <p className="font-bold text-green-600 dark:text-green-400 mt-2">{service.price_currency} {Number(service.price_amount).toLocaleString()}</p>
                )}
            </div>
            <Link to={`/services/${service.id}`} className="block mt-auto">
                <div className="relative h-48 overflow-hidden group">
                    <img src={service.image} alt={service.name?.[language]} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300" />
                </div>
            </Link>
            <div className="p-4 bg-gray-50 dark:bg-slate-800/50">
                <div className="flex items-center justify-center gap-4 flex-wrap">
                    {socialPlatforms.map((platform) => (
                        <div key={platform.key}>
                            {platform.link ? (
                                <a
                                    href={platform.link}
                                    target={platform.key === 'phone' ? undefined : "_blank"}
                                    rel={platform.key === 'phone' ? undefined : "noopener noreferrer"}
                                    className="group flex items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-md"
                                    title={platform.key.charAt(0).toUpperCase() + platform.key.slice(1)}
                                >
                                    <img
                                        src={platform.icon}
                                        alt={platform.key}
                                        className="w-6 h-6 transform transition-transform group-hover:scale-110"
                                    />
                                </a>
                            ) : (
                                <div className="flex items-center justify-center cursor-not-allowed opacity-50" title={platform.key.charAt(0).toUpperCase() + platform.key.slice(1)}>
                                    <img
                                        src={platform.icon}
                                        alt={platform.key}
                                        className="w-7 h-7"
                                    />
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </motion.div>
    );
};


const Services = () => {
    const { language } = useLanguage();
    const { services, banners, loading, districts, cities, service_categories, service_subcategories } = useSupabaseData();
    const query = useQuery();
    const navigate = useNavigate();
    const location = useLocation();

    const [searchTerm, setSearchTerm] = useState('');
    const [filterCategory, setFilterCategory] = useState('all');
    const [filterSubCategory, setFilterSubCategory] = useState('all');
    const [filterDistrict, setFilterDistrict] = useState('all');
    const [filterCity, setFilterCity] = useState('all');

    const [browseCategory, setBrowseCategory] = useState(null);
    const [browseSubCategory, setBrowseSubCategory] = useState(null);
    
    useEffect(() => {
        const categoryFromQuery = query.get('category');
        if (categoryFromQuery) {
            const foundCategory = service_categories.find(c => (c.name.en || c.name[language]) === decodeURIComponent(categoryFromQuery));
            if (foundCategory) {
                if (foundCategory.link) {
                    window.location.href = foundCategory.link;
                } else {
                    setFilterCategory(foundCategory.id.toString());
                }
            }
        } else {
            setFilterCategory('all');
        }
    }, [query, service_categories, language]);


    const isFiltering = searchTerm || filterCategory !== 'all' || filterSubCategory !== 'all' || filterDistrict !== 'all' || filterCity !== 'all';

    const pageBanners = banners.filter(b => b.page_target === 'services');

    const memoizedData = useMemo(() => {
        if (!services) return { categories: [], subCategories: [], districts: [], cities: [], groupedServices: {}, featuredServices: [] };

        const allCategories = service_categories
            .map(c => ({ id: c.id, name: c.name[language] || c.name.en, link: c.link }))
            .filter(c => c.name)
            .sort((a, b) => a.name.localeCompare(b.name));

        const allDistricts = districts
            .map(p => ({ id: p.id, name: p.name[language] || p.name.en }))
            .sort((a, b) => a.name.localeCompare(b.name));
        
        let allSubCategories = [];
        if (filterCategory === 'all') {
            allSubCategories = service_subcategories
                .map(sc => ({ id: sc.id, name: sc.name[language] || sc.name.en, link: sc.link }))
                .filter(sc => sc.name)
                .sort((a, b) => a.name.localeCompare(b.name));
        } else {
            allSubCategories = service_subcategories
                .filter(sc => sc.category_id === parseInt(filterCategory))
                .map(sc => ({ id: sc.id, name: sc.name[language] || sc.name.en, link: sc.link }))
                .filter(sc => sc.name)
                .sort((a, b) => a.name.localeCompare(b.name));
        }

        const availableCities = filterDistrict === 'all' 
            ? cities.map(c => ({ id: c.id, name: c.name[language] }))
            : cities.filter(c => c.district_id === parseInt(filterDistrict)).map(c => ({ id: c.id, name: c.name[language] }));

        const groupedServices = {};
        services.forEach(service => {
            const cat = service_categories.find(c => c.id === service.category_id)?.name?.[language];
            const subCat = service_subcategories.find(sc => sc.id === service.subcategory_id)?.name?.[language];
            if (!cat || !subCat) return;

            if (!groupedServices[cat]) groupedServices[cat] = {};
            if (!groupedServices[cat][subCat]) groupedServices[cat][subCat] = [];
            groupedServices[cat][subCat].push(service);
        });

        const browseSubcategoriesData = {};
        service_subcategories.forEach(sub => {
            const category = service_categories.find(c => c.id === sub.category_id);
            if (!category) return;
            const categoryName = category.name?.[language] || category.name.en;
            if (!browseSubcategoriesData[categoryName]) {
                browseSubcategoriesData[categoryName] = [];
            }
            browseSubcategoriesData[categoryName].push({
              name: sub.name[language] || sub.name.en,
              link: sub.link
            });
        });

        // Enhanced Featured Services Logic - Now Filters by ALL Selected Filters
        const featuredServices = services.filter(s => {
            if (!s.is_featured) return false;
            
            const matchesCategory = filterCategory === 'all' || s.category_id === parseInt(filterCategory);
            const matchesSubCategory = filterSubCategory === 'all' || s.subcategory_id === parseInt(filterSubCategory);
            
            let matchesLocation = false; 

            if (filterDistrict === 'all' && filterCity === 'all') {
                // CHANGED: Only show services marked as "All Districts" (National) when no location filter is active
                matchesLocation = s.is_all_districts === true;
            } else if (filterDistrict !== 'all') {
                 const hasCustomDistricts = s.district_ids && s.district_ids.length > 0;
                 
                 // If the service is marked as "All Districts" AND has custom districts, the custom districts override.
                 // Otherwise, if it's "All Districts" and no custom districts, it shows everywhere.
                 if (s.is_all_districts && !hasCustomDistricts) {
                     matchesLocation = true; 
                 } else {
                     // If it has custom districts (override active)
                     if (hasCustomDistricts) {
                         matchesLocation = s.district_ids.includes(parseInt(filterDistrict));
                     } else {
                         // No custom districts, check primary district.
                         matchesLocation = s.district_id === parseInt(filterDistrict);
                     }
                     
                     if (matchesLocation && filterCity !== 'all') {
                          const hasCustomCities = s.city_ids && s.city_ids.length > 0;
                          if (hasCustomCities) {
                              matchesLocation = s.city_ids.includes(parseInt(filterCity));
                          } else {
                               // If custom districts were selected (override active) but no custom cities,
                               // then any city within the custom district is valid for that service.
                               if (hasCustomDistricts) {
                                   const cityObj = cities.find(c => c.id === parseInt(filterCity));
                                   matchesLocation = cityObj && s.district_ids.includes(cityObj.district_id);
                               } else {
                                   // Fallback to primary city check if no custom districts and no custom cities
                                   matchesLocation = s.city_id === parseInt(filterCity);
                               }
                          }
                     }
                 }
            } else if (filterCity !== 'all') {
                // Case where District is ALL, but City is selected (rare but possible depending on UI flow, mostly for safety)
                const hasCustomCities = s.city_ids && s.city_ids.length > 0;
                if (hasCustomCities) {
                     matchesLocation = s.city_ids.includes(parseInt(filterCity));
                } else {
                     matchesLocation = s.city_id === parseInt(filterCity);
                }
            }
            
            return matchesCategory && matchesSubCategory && matchesLocation;
        });


        return { categories: allCategories, subCategories: allSubCategories, districts: allDistricts, cities: availableCities, groupedServices, browseSubcategoriesData, featuredServices };
    }, [services, language, filterCategory, filterSubCategory, filterDistrict, filterCity, districts, cities, service_categories, service_subcategories]);

    const featuredTitle = useMemo(() => {
        const parts = [];
        
        if (filterCategory !== 'all') {
             const cat = memoizedData.categories.find(c => c.id.toString() === filterCategory);
             if(cat) parts.push(cat.name);
        }

        if (filterSubCategory !== 'all') {
             const sub = memoizedData.subCategories.find(c => c.id.toString() === filterSubCategory);
             if(sub) parts.push(sub.name);
        }
        
        if (filterDistrict !== 'all') {
            const dist = memoizedData.districts.find(d => d.id.toString() === filterDistrict);
            if(dist) parts.push(dist.name);
        }

        if (filterCity !== 'all') {
            const city = memoizedData.cities.find(c => c.id.toString() === filterCity);
            if(city) parts.push(city.name);
        }

        if (parts.length > 0) {
            const name = parts.join(', ');
            return language === 'en' ? `Featured in ${name}` : 
                   language === 'si' ? `${name} හි විශේෂාංග` : 
                   `${name} இல் சிறப்பு`;
        }

        return language === 'en' ? 'Featured Services' : 
               language === 'si' ? 'විශේෂාංග සේවා' : 
               'சிறப்பு சேவைகள்';
    }, [filterCategory, filterSubCategory, filterDistrict, filterCity, language, memoizedData]);

    const filteredGridServices = useMemo(() => {
        if (!services || !isFiltering) return [];
        return services.filter(service => {
            const name = service.name?.[language] || '';
            const description = service.description?.[language] || '';
            
            const matchesSearch = name.toLowerCase().includes(searchTerm.toLowerCase()) || description.toLowerCase().includes(searchTerm.toLowerCase());
            const matchesCategory = filterCategory === 'all' || service.category_id === parseInt(filterCategory);
            const matchesSubCategory = filterSubCategory === 'all' || service.subcategory_id === parseInt(filterSubCategory);
            
            const matchesLocation = () => {
                if (filterDistrict === 'all' && filterCity === 'all') return true;
                
                const hasCustomDistricts = service.district_ids && service.district_ids.length > 0;

                // Case 1: Service is "All Districts" and has NO custom districts (standard "All Districts" behavior)
                if (service.is_all_districts && !hasCustomDistricts) {
                    return true; // Matches any district/city filter
                }

                // Case 2: Service has custom districts (override is active) OR it's not "All Districts"
                if(filterDistrict !== 'all') {
                    let isInDistrict = false;
                    if (hasCustomDistricts) { // If custom districts are defined, use them (override active)
                        isInDistrict = service.district_ids.includes(parseInt(filterDistrict));
                    } else { // No custom districts, use primary district
                        isInDistrict = service.district_id === parseInt(filterDistrict);
                    }

                    if (isInDistrict) {
                        if (filterCity !== 'all') {
                            const hasCustomCities = service.city_ids && service.city_ids.length > 0;
                            if (hasCustomCities) { // If custom cities are defined, use them
                                return service.city_ids.includes(parseInt(filterCity));
                            } else {
                                // If custom districts were selected but no custom cities,
                                // any city within the *matched* custom district is valid.
                                if (hasCustomDistricts) return true; // Since we already matched a custom district.
                                // Fallback to primary city for services without custom cities
                                return service.city_id === parseInt(filterCity);
                            }
                        }
                        return true; // District matched, no city filter or city also matched
                    }
                    return false; // Did not match district
                }

                // Case 3: Filtering by City only (filterDistrict is 'all')
                if (filterCity !== 'all' && filterDistrict === 'all') {
                    const hasCustomCities = service.city_ids && service.city_ids.length > 0;

                    if (hasCustomCities) {
                        return service.city_ids.includes(parseInt(filterCity));
                    }
                    // If no custom cities, but has custom districts, check if filterCity belongs to any of the custom districts.
                    if (hasCustomDistricts) {
                        const cityObj = cities.find(c => c.id === parseInt(filterCity));
                        return cityObj && service.district_ids.includes(cityObj.district_id);
                    }
                    // Fallback to primary city check
                    return service.city_id === parseInt(filterCity);
                }
                
                return false;
            };
            
            return matchesSearch && matchesCategory && matchesSubCategory && matchesLocation();
        });
    }, [services, language, searchTerm, filterCategory, filterSubCategory, filterDistrict, filterCity, isFiltering, cities]);

    const handleFilterCategoryChange = (value) => {
        setFilterCategory(value);
        setFilterSubCategory('all');
        const category = memoizedData.categories.find(c => c.id.toString() === value);
        
        const searchParams = new URLSearchParams(location.search);
        if (category && value !== 'all') {
            searchParams.set('category', encodeURIComponent(category.name));
        } else {
            searchParams.delete('category');
        }
        navigate(`${location.pathname}?${searchParams.toString()}`);

        if (category?.link) {
            window.location.href = category.link;
        }
    };
    
    const handleFilterSubCategoryChange = (value) => {
        setFilterSubCategory(value);
        const subCategory = memoizedData.subCategories.find(c => c.id.toString() === value);
        if (subCategory?.link) {
            window.location.href = subCategory.link;
        }
    };

    const handleFilterDistrictChange = (value) => {
        setFilterDistrict(value);
        setFilterCity('all');
    };

    const handleBrowseCategoryClick = (category) => {
        if (category.link) {
            window.location.href = category.link;
        } else {
            setBrowseCategory(category.name);
            const cat = memoizedData.categories.find(c => c.name === category.name);
            if (cat) {
                handleFilterCategoryChange(cat.id.toString());
            }
        }
    };

    const handleBrowseSubCategoryClick = (subCategory) => {
        if (subCategory.link) {
            window.location.href = subCategory.link;
        } else {
            setBrowseSubCategory(subCategory.name);
        }
    };

    const renderBreadcrumbs = () => (
        <div className="flex items-center space-x-2 text-sm text-gray-500 dark:text-slate-400 mb-6">
            <button onClick={() => { setBrowseCategory(null); setBrowseSubCategory(null); handleFilterCategoryChange('all'); }} className="hover:text-green-600 dark:hover:text-green-400">
                {language === 'en' ? 'All Categories' : language === 'si' ? 'සියලු වර්ග' : 'அனைத்து வகைகள்'}
            </button>
            {browseCategory && (
                <>
                    <ChevronRight className="w-4 h-4" />
                    <button onClick={() => setBrowseSubCategory(null)} className={`hover:text-green-600 dark:hover:text-green-400 ${!browseSubCategory ? 'font-semibold text-green-700 dark:text-green-300' : ''}`}>
                        {browseCategory}
                    </button>
                </>
            )}
            {browseSubCategory && (
                 <>
                    <ChevronRight className="w-4 h-4" />
                    <span className="font-semibold text-green-700 dark:text-green-300">{browseSubCategory}</span>
                </>
            )}
        </div>
    );
    
    const pageTitle = { en: 'Our Services', si: 'අපගේ සේවා', ta: 'எங்கள் சேவைகள்' };
    
    // Logic to show Featured Carousel if there are items to show
    const showFeaturedCarousel = memoizedData.featuredServices.length > 0;

    return (
        <>
            <Helmet>
                <title>{pageTitle[language]} - Infolanka.lk</title>
                <meta name="description" content="Explore a wide range of services in Sri Lanka." />
            </Helmet>

            <div className="min-h-screen bg-gradient-to-br from-green-50/50 to-blue-50/50 dark:from-slate-900 dark:to-slate-950 py-16">
                <div className="container mx-auto px-4">
                    <motion.h1
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className={`text-5xl md:text-6xl font-extrabold text-center mb-6 text-green-700 dark:text-green-400 leading-tight ${language === 'si' ? 'sinhala-text' : language === 'ta' ? 'tamil-text' : ''}`}
                    >
                        {pageTitle[language]}
                    </motion.h1>
                    
                    {showFeaturedCarousel ? (
                        <FeaturedServicesCarousel services={memoizedData.featuredServices} language={language} title={featuredTitle} />
                    ) : (
                        <PageBannerCarousel banners={pageBanners} language={language} />
                    )}

                    <motion.p
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className={`text-xl text-center text-gray-600 dark:text-slate-300 mb-12 max-w-3xl mx-auto ${language === 'si' ? 'sinhala-text' : language === 'ta' ? 'tamil-text' : ''}`}
                    >
                        {language === 'en' ? 'Find the best local businesses and services across Sri Lanka.' :
                         language === 'si' ? 'ශ්‍රී ලංකාව පුරා හොඳම දේශීය ව්‍යාපාර සහ සේවා සොයන්න.' :
                         'இலங்கை முழுவதும் சிறந்த உள்ளூர் வணிகங்கள் மற்றும் சேவைகளைக் கண்டறியவும்.'}
                    </motion.p>
                    
                    <div className="max-w-6xl mx-auto mb-16 p-8 bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm rounded-2xl shadow-xl dark:shadow-black/30 space-y-6 border border-gray-100 dark:border-slate-800">
                         <div className="relative">
                            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 dark:text-slate-500 w-5 h-5" />
                            <Input
                                type="text"
                                placeholder={language === 'en' ? 'Search anything to filter...' : language === 'si' ? 'පෙරීමට ඕනෑම දෙයක් සොයන්න...' : 'வடிகட்ட எதையும் தேடவும்...'}
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="pl-12 h-14 text-lg border-gray-300 dark:border-slate-700 focus:border-green-500 focus:ring-green-500 rounded-xl bg-white dark:bg-slate-800"
                            />
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
                            <Select value={filterDistrict} onValueChange={handleFilterDistrictChange}>
                                <SelectTrigger className="h-14 text-base rounded-xl dark:bg-slate-800 dark:border-slate-700"><MapPin className="mr-2 h-5 w-5 text-gray-500 dark:text-slate-400" /><SelectValue placeholder="All Districts" /></SelectTrigger>
                                <SelectContent><SelectItem value="all">All Districts</SelectItem>{memoizedData.districts.map(p => <SelectItem key={p.id} value={p.id.toString()}>{p.name}</SelectItem>)}</SelectContent>
                            </Select>
                             <Select value={filterCity} onValueChange={setFilterCity} disabled={filterDistrict === 'all'}>
                                <SelectTrigger className="h-14 text-base rounded-xl disabled:bg-gray-100 dark:disabled:bg-slate-800/50 dark:bg-slate-800 dark:border-slate-700"><MapPin className="mr-2 h-5 w-5 text-gray-500 dark:text-slate-400" /><SelectValue placeholder="All Cities" /></SelectTrigger>
                                <SelectContent><SelectItem value="all">All Cities</SelectItem>{memoizedData.cities.map(c => <SelectItem key={c.id} value={c.id.toString()}>{c.name}</SelectItem>)}</SelectContent>
                            </Select>
                            <Select value={filterCategory} onValueChange={handleFilterCategoryChange}>
                                <SelectTrigger className="h-14 text-base rounded-xl dark:bg-slate-800 dark:border-slate-700"><Tags className="mr-2 h-5 w-5 text-gray-500 dark:text-slate-400" /><SelectValue placeholder="All Categories" /></SelectTrigger>
                                <SelectContent><SelectItem value="all">All Categories</SelectItem>{memoizedData.categories.map(cat => <SelectItem key={cat.id} value={cat.id.toString()}>{cat.name}</SelectItem>)}</SelectContent>
                            </Select>
                            <Select value={filterSubCategory} onValueChange={handleFilterSubCategoryChange} disabled={filterCategory === 'all'}>
                                <SelectTrigger className="h-14 text-base rounded-xl disabled:bg-gray-100 dark:disabled:bg-slate-800/50 dark:bg-slate-800 dark:border-slate-700"><Building className="mr-2 h-5 w-5 text-gray-500 dark:text-slate-400" /><SelectValue placeholder="All Subcategories" /></SelectTrigger>
                                <SelectContent><SelectItem value="all">All Subcategories</SelectItem>{memoizedData.subCategories.map(subCat => <SelectItem key={subCat.id} value={subCat.id.toString()}>{subCat.name}</SelectItem>)}</SelectContent>
                            </Select>
                        </div>
                    </div>
                    {loading ? <HorizontalLoader /> : (
                        isFiltering ? (
                            // Filtered Grid View
                            <AnimatePresence>
                                <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                                    {filteredGridServices.map((service) => <ServiceCard key={service.id} service={service} language={language} cities={cities} />)}
                                </motion.div>
                                {filteredGridServices.length === 0 && <p className="text-center py-10 text-gray-500 dark:text-slate-400">No services found for your filter.</p>}
                            </AnimatePresence>
                        ) : (
                            // Browsing View
                            <div>
                                {renderBreadcrumbs()}
                                <AnimatePresence mode="wait">
                                    <motion.div
                                        key={browseCategory ? (browseSubCategory ? 'services' : 'subcategories') : 'categories'}
                                        initial={{ opacity: 0, x: 20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        exit={{ opacity: 0, x: -20 }}
                                        transition={{ duration: 0.3, ease: 'easeInOut' }}
                                    >
                                        {!browseCategory && (
                                            // Show Main Categories
                                            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                                                {memoizedData.categories.map(cat => (
                                                    <button key={cat.id} onClick={() => handleBrowseCategoryClick(cat)} className="text-left group bg-white dark:bg-slate-900 p-6 rounded-xl shadow-lg dark:shadow-black/20 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 flex items-center justify-between border dark:border-slate-800">
                                                        <span className="font-bold text-lg text-gray-800 dark:text-slate-200 group-hover:text-green-600 dark:group-hover:text-green-400">{cat.name}</span>
                                                        <ArrowRight className="w-6 h-6 text-green-400 group-hover:text-green-600 dark:group-hover:text-green-400 group-hover:translate-x-1 transition-transform" />
                                                    </button>
                                                ))}
                                            </div>
                                        )}
                                        {browseCategory && !browseSubCategory && (
                                            // Show Sub Categories
                                            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                                                {(memoizedData.browseSubcategoriesData[browseCategory] || []).map(subCat => (
                                                    <button key={subCat.name} onClick={() => handleBrowseSubCategoryClick(subCat)} className="text-left group bg-white dark:bg-slate-900 p-6 rounded-xl shadow-lg dark:shadow-black/20 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 flex items-center justify-between border dark:border-slate-800">
                                                        <span className="font-bold text-lg text-gray-800 dark:text-slate-200 group-hover:text-green-600 dark:group-hover:text-green-400">{subCat.name}</span>
                                                        <ArrowRight className="w-6 h-6 text-green-400 group-hover:text-green-600 dark:group-hover:text-green-400 group-hover:translate-x-1 transition-transform" />
                                                    </button>
                                                ))}
                                            </div>
                                        )}
                                        {browseCategory && browseSubCategory && (
                                            // Show Service Cards
                                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                                                {(memoizedData.groupedServices[browseCategory]?.[browseSubCategory] || []).map(service => (
                                                    <ServiceCard key={service.id} service={service} language={language} cities={cities} />
                                                ))}
                                            </div>
                                        )}
                                    </motion.div>
                                </AnimatePresence>
                            </div>
                        )
                    )}
                </div>
            </div>
        </>
    );
};

export default Services;
