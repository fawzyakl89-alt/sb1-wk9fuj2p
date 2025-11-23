import { Home, Droplets, Building2, Layout } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

export default function Services() {
  const { language, t } = useLanguage();

  const services = [
    {
      icon: Layout,
      titleKey: 'services.floors',
      titleEnKey: 'services.floorsEn',
      descKey: 'services.floorsDesc'
    },
    {
      icon: Home,
      titleKey: 'services.walls',
      titleEnKey: 'services.wallsEn',
      descKey: 'services.wallsDesc'
    },
    {
      icon: Droplets,
      titleKey: 'services.bathrooms',
      titleEnKey: 'services.bathroomsEn',
      descKey: 'services.bathroomsDesc'
    },
    {
      icon: Building2,
      titleKey: 'services.commercial',
      titleEnKey: 'services.commercialEn',
      descKey: 'services.commercialDesc'
    }
  ];
  return (
    <section id="services" className="py-24 bg-black">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-5xl md:text-6xl font-light text-white mb-4">
            {t('services.title')}
          </h2>
          <p className="text-xl text-gray-400">{t('services.subtitle')}</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="group relative bg-gray-900 rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-gray-800 hover:border-white"
              >
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-white to-gray-600 rounded-t-3xl transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>

                <div className="mb-6">
                  <div className="w-16 h-16 bg-gray-800 rounded-2xl flex items-center justify-center group-hover:bg-white transition-colors duration-300">
                    <Icon className="w-8 h-8 text-white group-hover:text-black transition-colors duration-300" />
                  </div>
                </div>

                <h3 className="text-2xl font-medium text-white mb-2" dir={language === 'ar' ? 'rtl' : 'ltr'}>
                  {t(service.titleKey)}
                </h3>
                <p className="text-sm text-gray-400 mb-4">{t(service.titleEnKey)}</p>
                <p className="text-gray-300 leading-relaxed" dir={language === 'ar' ? 'rtl' : 'ltr'}>
                  {t(service.descKey)}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
