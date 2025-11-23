import { ChevronDown } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

export default function Hero() {
  const { language, t } = useLanguage();
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black">
      <div className="absolute inset-0 opacity-20">
        <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-black to-gray-900"></div>
        <div className="absolute top-20 right-10 w-72 h-72 bg-gray-800 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
        <div className="absolute -bottom-8 left-20 w-72 h-72 bg-gray-900 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-24 text-center">
        <div className="animate-fade-in mb-8">
          <img
            src="/لوجو ابيض.png"
            alt="Logo"
            className="h-20 w-20 mx-auto mb-8 object-contain opacity-90"
          />
        </div>
        <div className="animate-fade-in">
          <h1 className="text-6xl md:text-8xl font-light tracking-tight text-white mb-6 leading-tight" dir={language === 'ar' ? 'rtl' : 'ltr'}>
            {t('hero.title1')}
            <br />
            <span className="font-semibold">{t('hero.title2')}</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 mb-12 max-w-3xl mx-auto leading-relaxed" dir={language === 'ar' ? 'rtl' : 'ltr'}>
            {t('hero.subtitle')}
            <br />
            <span className="text-lg">{t('hero.features')}</span>
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button className="px-10 py-4 bg-white text-black rounded-full hover:bg-gray-200 transition-all duration-300 text-lg font-medium shadow-lg hover:shadow-xl transform hover:-translate-y-1">
              {t('hero.freeConsultation')}
            </button>
            <button className="px-10 py-4 border-2 border-white text-white rounded-full hover:bg-white hover:text-black transition-all duration-300 text-lg font-medium">
              {t('hero.viewWorks')}
            </button>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <ChevronDown className="w-8 h-8 text-gray-400" />
      </div>
    </section>
  );
}
