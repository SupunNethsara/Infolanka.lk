import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Award, Leaf, Search, ArrowRight, Briefcase, BookOpen } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import { useSupabaseData } from '@/contexts/SupabaseContext';
import { useMemo } from 'react';
import HeroCarousel from '@/components/HeroCarousel';
import DestinationsCarousel from '@/components/DestinationsCarousel';
import BlogCategoryCarousel from '@/components/BlogCategoryCarousel';

const Home = () => {
  const { language, getTranslation } = useLanguage();
  const { destinations, banners, cities, service_categories, blog_categories } = useSupabaseData();

  const homeBanners = useMemo(() => {
    return banners.filter(b => b.page_target === 'home');
  }, [banners]);

  const whyChooseUs = {
    en: [
      {
        icon: Award,
        title: 'Authentic Information',
        desc: 'Providing reliable and curated content about Sri Lanka’s treasures.',
      },
      {
        icon: Search,
        title: 'Easy Business Search',
        desc: 'Connecting you with local businesses and services effortlessly.',
      },
      {
        icon: Leaf,
        title: 'Eco-Friendly Promotion',
        desc: 'Promoting tourism and businesses with a focus on sustainability.',
      },
    ],
    si: [
      {
        icon: Award,
        title: 'විශ්වාසනීය තොරතුරු',
        desc: 'ශ්‍රී ලංකාවේ වස්තුන් පිළිබඳ විශ්වාසනීය සහ තෝරාගත් අන්තර්ගතයන් සැපයීම.',
      },
      {
        icon: Search,
        title: 'පහසු ව්‍යාපාර සෙවීම',
        desc: 'දේශීය ව්‍යාපාර සහ සේවාවන් සමඟ ඔබව පහසුවෙන් සම්බන්ධ කිරීම.',
      },
      {
        icon: Leaf,
        title: 'පරිසර හිතකාමී ප්‍රවර්ධනය',
        desc: 'තිරසාරත්වය කෙරෙහි අවධානය යොමු කරමින් සංචාරක සහ ව්‍යාපාර ප්‍රවර්ධනය කිරීම.',
      },
    ],
    ta: [
      {
        icon: Award,
        title: 'உண்மையான தகவல்',
        desc: 'இலங்கையின் பொக்கிஷங்கள் பற்றிய நம்பகமான மற்றும் தொகுக்கப்பட்ட உள்ளடக்கத்தை வழங்குதல்.',
      },
      {
        icon: Search,
        title: 'எளிதான வணிகத் தேடல்',
        desc: 'உள்ளூர் வணிகங்கள் மற்றும் சேவைகளுடன் உங்களை சிரமமின்றி இணைத்தல்.',
      },
      {
        icon: Leaf,
        title: 'சுற்றுச்சூழல் நட்பு ஊக்குவிப்பு',
        desc: 'நிலைத்தன்மையை மையமாகக் கொண்டு சுற்றுலா மற்றும் வணிகங்களை மேம்படுத்துதல்.',
      },
    ],
  };

  const featuredDestinations = destinations.slice(0, 8);
  
  const allServiceCategories = useMemo(() => {
    if (!service_categories) return [];
    return service_categories
        .map(c => ({ id: c.id, name: c.name[language] || c.name.en }))
        .filter(c => c.name)
        .sort((a, b) => a.name.localeCompare(b.name));
  }, [service_categories, language]);


  return (
    <>
      <Helmet>
        <title>Infolanka.lk - Discover Sri Lanka</title>
        <meta name="description" content="Explore the beauty, culture, and services of Sri Lanka with Infolanka.lk" />
      </Helmet>

      <HeroCarousel banners={homeBanners} />

      <section className="py-16 md:py-24 bg-white dark:bg-slate-950">
        <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              {getTranslation('home.whyChooseUsPrefix', language)} <span className="text-green-600">Infolanka.lk</span>?
            </h2>
            <p className="max-w-3xl mx-auto text-gray-600 dark:text-slate-300 mb-12">
              {getTranslation('home.whyChooseUsDesc', language)}
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {whyChooseUs[language].map((item, index) => (
                <motion.div 
                  key={index} 
                  className="bg-gray-50 dark:bg-slate-900 p-8 rounded-xl shadow-sm hover:shadow-lg hover:-translate-y-2 transition-all duration-300 border border-gray-100 dark:border-slate-800"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <div className="bg-green-100 dark:bg-green-900/50 text-green-600 dark:text-green-400 rounded-full p-4 inline-block mb-4">
                    <item.icon className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                  <p className="text-gray-600 dark:text-slate-300">{item.desc}</p>
                </motion.div>
              ))}
            </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-gray-50 dark:bg-slate-900">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold">
              {getTranslation('home.exploreDestinations', language)}
            </h2>
            <p className="max-w-2xl mx-auto text-gray-600 dark:text-slate-300 mt-2">
              {getTranslation('home.exploreDestinationsDesc', language)}
            </p>
          </div>
          <DestinationsCarousel destinations={featuredDestinations} cities={cities} language={language} />
          <div className="text-center mt-12">
            <Button asChild size="lg" className="bg-green-600 hover:bg-green-700">
              <Link to="/destinations">
                {getTranslation('home.viewAllDestinations', language)}
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
      
      <section className="py-16 md:py-24 bg-white dark:bg-slate-950">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold flex items-center justify-center gap-3">
               <BookOpen className="text-green-600" /> {getTranslation('home.exploreBlogs', language)}
            </h2>
          </div>
          <BlogCategoryCarousel categories={blog_categories} language={language} />
        </div>
      </section>

      <section className="py-16 md:py-24 bg-gray-50 dark:bg-slate-900">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold">
              {getTranslation('home.featuredServices', language)}
            </h2>
            <p className="max-w-2xl mx-auto text-gray-600 dark:text-slate-300 mt-2">
              {getTranslation('home.featuredServicesDesc', language)}
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
            {allServiceCategories.map((category, index) => (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                className="flex"
              >
                <Link 
                  to={`/services?category=${encodeURIComponent(category.name)}`} 
                  className="group flex flex-col items-center justify-between text-center p-4 bg-white dark:bg-slate-800 rounded-lg shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 border border-gray-100 dark:border-slate-700 w-full h-full"
                >
                  <div className="mb-3 bg-green-100 dark:bg-green-900/50 text-green-600 dark:text-green-400 rounded-full p-3">
                     <Briefcase className="w-6 h-6" />
                  </div>
                  <h3 className="text-base font-semibold group-hover:text-green-600 dark:group-hover:text-green-400">{category.name}</h3>
                </Link>
              </motion.div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Button asChild size="lg" variant="outline" className="border-green-600 text-green-600 hover:bg-green-50 dark:hover:bg-slate-800 hover:text-green-700 dark:text-green-400 dark:border-green-700 dark:hover:text-green-300">
              <Link to="/services">
                {getTranslation('home.browseAllServices', language)}
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;