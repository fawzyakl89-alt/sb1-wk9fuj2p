import { useLanguage } from '../contexts/LanguageContext';

export default function Footer() {
  const { language, t } = useLanguage();
  return (
    <footer className="bg-black border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          <div>
            <img
              src="/لوجو ابيض.png"
              alt="Logo"
              className="h-12 w-12 mb-4 object-contain"
            />
            <h3 className="text-white font-semibold text-lg mb-2">Microcement</h3>
            <p className="text-gray-400" dir={language === 'ar' ? 'rtl' : 'ltr'}>
              {t('footer.description')}
            </p>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4" dir={language === 'ar' ? 'rtl' : 'ltr'}>{t('footer.services')}</h4>
            <ul className="space-y-2" dir={language === 'ar' ? 'rtl' : 'ltr'}>
              <li><a href="#services" className="text-gray-400 hover:text-white transition-colors">{t('services.floors')}</a></li>
              <li><a href="#services" className="text-gray-400 hover:text-white transition-colors">{t('services.walls')}</a></li>
              <li><a href="#services" className="text-gray-400 hover:text-white transition-colors">{t('services.bathrooms')}</a></li>
              <li><a href="#services" className="text-gray-400 hover:text-white transition-colors">{t('services.commercial')}</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4" dir={language === 'ar' ? 'rtl' : 'ltr'}>{t('footer.links')}</h4>
            <ul className="space-y-2" dir={language === 'ar' ? 'rtl' : 'ltr'}>
              <li><a href="#home" className="text-gray-400 hover:text-white transition-colors">{t('nav.home')}</a></li>
              <li><a href="#projects" className="text-gray-400 hover:text-white transition-colors">{t('footer.ourWorks')}</a></li>
              <li><a href="#contact" className="text-gray-400 hover:text-white transition-colors">{t('footer.contactUs')}</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4" dir={language === 'ar' ? 'rtl' : 'ltr'}>{t('footer.contactUs')}</h4>
            <ul className="space-y-2 text-gray-400" dir={language === 'ar' ? 'rtl' : 'ltr'}>
              <li>+966 50 123 4567</li>
              <li>info@microcement.sa</li>
              <li>الرياض، السعودية</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8">
          <p className="text-center text-gray-500">
            {t('footer.copyright')}
          </p>
        </div>
      </div>
    </footer>
  );
}
