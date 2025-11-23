import { Menu, X, Languages } from 'lucide-react';
import { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { language, toggleLanguage, t } = useLanguage();

  const navLinks = [
    { label: t('nav.home'), href: '#home' },
    { label: t('nav.projects'), href: '#projects' },
    { label: t('nav.services'), href: '#services' },
    { label: t('nav.contact'), href: '#contact' }
  ];

  return (
    <nav className="sticky top-0 z-50 bg-black border-b border-gray-800">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <img
            src="/لوجو ابيض.png"
            alt="ART LAB Logo"
            className="h-12 w-12 object-contain"
          />
          <h1 className="text-white font-semibold text-xl">Microcement</h1>
        </div>

        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-gray-300 hover:text-white transition-colors duration-300"
            >
              {link.label}
            </a>
          ))}
          <button
            onClick={toggleLanguage}
            className="p-2 text-gray-300 hover:text-white transition-colors duration-300"
            title={language === 'ar' ? 'Switch to English' : 'التبديل للعربية'}
          >
            <Languages className="w-5 h-5" />
          </button>
          <button className="px-6 py-2 bg-white text-black rounded-full hover:bg-gray-200 transition-colors font-medium">
            {t('nav.consultation')}
          </button>
        </div>

        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-white"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {isOpen && (
        <div className="md:hidden bg-gray-900 border-t border-gray-800">
          <div className="px-6 py-4 space-y-4">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="block text-gray-300 hover:text-white transition-colors"
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <button
              onClick={toggleLanguage}
              className="flex items-center gap-2 text-gray-300 hover:text-white transition-colors"
            >
              <Languages className="w-5 h-5" />
              <span>{language === 'ar' ? 'English' : 'عربي'}</span>
            </button>
            <button className="w-full px-6 py-2 bg-white text-black rounded-full hover:bg-gray-200 transition-colors font-medium">
              {t('nav.consultation')}
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
