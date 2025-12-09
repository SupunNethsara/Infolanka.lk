import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '@/contexts/LanguageContext';
import { Facebook, Twitter, Instagram, Youtube } from 'lucide-react';

const Footer = () => {
  const { language, getTranslation } = useLanguage();

  const quickLinks = [
    { path: '/about', label: getTranslation('nav.about', language) },
    { path: '/destinations', label: getTranslation('nav.destinations', language) },
    { path: '/services', label: getTranslation('nav.services', language) },
    { path: '/blog', label: getTranslation('nav.blog', language) },
    { path: '/contact', label: getTranslation('nav.contact', language) },
    { path: '/admin', label: 'Admin' },
  ];

  const socialLinks = [
    { icon: Facebook, href: 'https://www.facebook.com/' },
    { icon: Twitter, href: 'https://twitter.com/' },
    { icon: Instagram, href: 'https://www.instagram.com/' },
    { icon: Youtube, href: 'https://www.youtube.com/' },
  ];

  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="container mx-auto px-6 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-8">
          {/* About Section */}
          <div className="lg:col-span-2">
            <h3 className="text-2xl font-bold text-white mb-4">Infolanka.lk</h3>
            <p className="text-gray-400 max-w-md">
              {getTranslation('footer.aboutText', language)}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">
              {getTranslation('footer.quickLinks', language)}
            </h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <Link to={link.path} className="hover:text-green-400 transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">
              {getTranslation('footer.contactDetails', language)}
            </h3>
            <ul className="space-y-3 text-gray-400">
              <li>{getTranslation('footer.address', language)}</li>
              <li><a href="tel:+94703636539" className="hover:text-green-400">070 36 36 539</a></li>
              <li><a href={`mailto:${getTranslation('footer.email')}`} className="hover:text-green-400">{getTranslation('footer.email', language)}</a></li>
            </ul>
            <div className="flex space-x-4 mt-6">
              {socialLinks.map((social, index) => (
                <a key={index} href={social.href} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-green-400 transition-colors">
                  <social.icon className="w-6 h-6" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 mt-8 text-center text-sm text-gray-500">
          <p>
            Copyright © {new Date().getFullYear()} &nbsp;
            <span className="font-semibold text-green-400">infolanka.lk</span>&nbsp;
            {getTranslation('footer.copyright', language)} | Designed by Viranga Liyanage
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;