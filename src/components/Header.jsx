import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, Globe, Search, Sun, Moon } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLanguage } from '@/contexts/LanguageContext';
import { useSupabaseData } from '@/contexts/SupabaseContext';
import { useTheme } from '@/contexts/ThemeContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { language, setLanguage, getTranslation } = useLanguage();
  const { site_settings } = useSupabaseData();
  const { theme, toggleTheme } = useTheme();

  const logoUrl = site_settings?.logo_url;

  const navItems = [
    { path: '/', label: getTranslation('nav.home', language) },
    { path: '/about', label: getTranslation('nav.about', language) },
    { path: '/destinations', label: getTranslation('nav.destinations', language) },
    { path: '/services', label: getTranslation('nav.services', language) },
    { path: '/blog', label: getTranslation('nav.blog', language) },
    { path: '/contact', label: getTranslation('nav.contact', language) },
  ];

  const languages = [
    { code: 'en', label: 'English' },
    { code: 'si', label: 'සිංහල' },
    { code: 'ta', label: 'தமிழ்' },
  ];
  
  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const searchTerm = e.target.elements.search.value;
    if (searchTerm) {
      setIsSearchOpen(false);
      navigate(`/search?q=${encodeURIComponent(searchTerm)}`);
    }
  }

  return (
    <>
      <header className="bg-white dark:bg-slate-900 text-gray-800 dark:text-slate-200 sticky top-0 z-40 shadow-md dark:shadow-slate-800">
        <nav className="container mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            <Link to="/" className="hover:opacity-80 transition-opacity">
              {logoUrl && logoUrl !== 'infolanka.lk' ? (
                <img src={logoUrl} alt="Infolanka.lk Logo" className="h-12" />
              ) : (
                <span className="text-2xl font-bold text-green-600">Infolanka.lk</span>
              )}
            </Link>

            <div className="hidden lg:flex items-center space-x-6 font-medium">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`hover:text-green-600 transition-colors ${
                    location.pathname === item.path ? 'text-green-600 font-semibold' : ''
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </div>
            
            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsSearchOpen(true)}
                className="text-gray-600 dark:text-slate-300 hover:bg-gray-100 dark:hover:bg-slate-800"
                aria-label="Open search"
              >
                <Search className="w-5 h-5" />
              </Button>

              <Button
                variant="ghost"
                size="icon"
                onClick={toggleTheme}
                className="text-gray-600 dark:text-slate-300 hover:bg-gray-100 dark:hover:bg-slate-800"
                aria-label="Toggle theme"
              >
                {theme === 'light' ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
              </Button>
            
              <div className="hidden lg:block">
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="sm" className="text-gray-600 dark:text-slate-300 hover:text-green-600 hover:bg-gray-100 dark:hover:bg-slate-800">
                      <Globe className="w-4 h-4 mr-2" />
                      {languages.find(l => l.code === language)?.label.split(' ')[0]}
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    {languages.map((lang) => (
                      <DropdownMenuItem
                        key={lang.code}
                        onClick={() => setLanguage(lang.code)}
                        className={language === lang.code ? 'bg-green-50 dark:bg-green-900/50' : ''}
                      >
                        {lang.label}
                      </DropdownMenuItem>
                    ))}
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>

              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="lg:hidden p-2 hover:bg-gray-100 dark:hover:bg-slate-800 rounded-full transition-colors"
                aria-label="Open menu"
              >
                {isMenuOpen ? <X className="w-6 h-6 text-gray-600 dark:text-slate-300" /> : <Menu className="w-6 h-6 text-gray-600 dark:text-slate-300" />}
              </button>
            </div>
          </div>

          <AnimatePresence>
            {isMenuOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="lg:hidden mt-4 space-y-2 bg-white dark:bg-slate-900"
              >
                {navItems.map((item) => (
                  <Link
                    key={item.path}
                    to={item.path}
                    onClick={() => setIsMenuOpen(false)}
                    className={`block py-2 px-4 rounded-lg hover:bg-green-50 dark:hover:bg-slate-800 transition-colors ${
                      location.pathname === item.path ? 'bg-green-100 text-green-600 dark:bg-slate-800' : ''
                    }`}
                  >
                    {item.label}
                  </Link>
                ))}
                
                <div className="pt-2 border-t border-gray-200 dark:border-slate-700">
                  <p className="px-4 py-2 text-sm font-semibold text-gray-500 dark:text-slate-400">Language</p>
                  {languages.map((lang) => (
                    <button
                      key={lang.code}
                      onClick={() => {
                        setLanguage(lang.code);
                        setIsMenuOpen(false);
                      }}
                      className={`block w-full text-left py-2 px-4 rounded-lg hover:bg-green-50 dark:hover:bg-slate-800 transition-colors ${
                        language === lang.code ? 'bg-green-100 text-green-600 dark:bg-slate-800' : ''
                      }`}
                    >
                      {lang.label}
                    </button>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </nav>
      </header>

      <AnimatePresence>
        {isSearchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex justify-center items-start pt-20 md:pt-32 px-4"
            onClick={() => setIsSearchOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.95, y: -20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: -20 }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              className="relative w-full max-w-xl"
              onClick={(e) => e.stopPropagation()}
            >
              <form onSubmit={handleSearchSubmit}>
                <Input
                  name="search"
                  type="search"
                  placeholder={getTranslation('search.placeholder', language)}
                  className="w-full h-14 pl-12 text-lg bg-white/90 dark:bg-slate-800/90 border-2 border-gray-300 dark:border-slate-600 focus:border-green-500 focus:ring-green-500"
                  autoFocus
                />
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-6 h-6 text-gray-400 dark:text-slate-500" />
              </form>
              <button
                onClick={() => setIsSearchOpen(false)}
                className="absolute -top-4 -right-4 w-9 h-9 bg-white dark:bg-slate-700 rounded-full flex items-center justify-center shadow-lg hover:bg-gray-200 dark:hover:bg-slate-600 transition"
                aria-label="Close search"
              >
                <X className="w-5 h-5 text-gray-600 dark:text-slate-300" />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Header;