import { Shield, Droplets, Sparkles, Zap } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

export default function WhyChooseUs() {
  const { language, t } = useLanguage();

  const reasons = [
    {
      icon: Shield,
      titleKey: 'whyUs.durability',
      titleEnKey: 'whyUs.durabilityEn',
      descKey: 'whyUs.durabilityDesc'
    },
    {
      icon: Droplets,
      titleKey: 'whyUs.waterproof',
      titleEnKey: 'whyUs.waterproofEn',
      descKey: 'whyUs.waterproofDesc'
    },
    {
      icon: Sparkles,
      titleKey: 'whyUs.premium',
      titleEnKey: 'whyUs.premiumEn',
      descKey: 'whyUs.premiumDesc'
    },
    {
      icon: Zap,
      titleKey: 'whyUs.fast',
      titleEnKey: 'whyUs.fastEn',
      descKey: 'whyUs.fastDesc'
    }
  ];
  return (
    <section className="py-24 bg-black relative overflow-hidden">
      <div className="absolute inset-0 opacity-20">
        <div className="absolute inset-0 bg-gradient-to-br from-gray-900 to-black"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-5xl md:text-6xl font-light text-white mb-4">
            {t('whyUs.title')}
          </h2>
          <p className="text-xl text-gray-400">{t('whyUs.subtitle')}</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {reasons.map((reason, index) => {
            const Icon = reason.icon;
            return (
              <div
                key={index}
                className="group relative"
              >
                <div className="absolute inset-0 bg-white rounded-3xl transform group-hover:scale-105 transition-transform duration-300"></div>
                <div className="relative bg-gray-900 rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform -translate-x-1 -translate-y-1 group-hover:translate-x-0 group-hover:translate-y-0 border border-gray-800">
                  <div className="mb-6">
                    <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center">
                      <Icon className="w-8 h-8 text-black" />
                    </div>
                  </div>

                  <h3 className="text-2xl font-medium text-white mb-2" dir={language === 'ar' ? 'rtl' : 'ltr'}>
                    {t(reason.titleKey)}
                  </h3>
                  <p className="text-sm text-gray-400 mb-4">{t(reason.titleEnKey)}</p>
                  <p className="text-gray-300 leading-relaxed" dir={language === 'ar' ? 'rtl' : 'ltr'}>
                    {t(reason.descKey)}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-20 bg-gradient-to-r from-white to-gray-300 rounded-3xl p-12 text-center shadow-2xl">
          <h3 className="text-3xl md:text-4xl font-light text-black mb-4" dir={language === 'ar' ? 'rtl' : 'ltr'}>
            {t('whyUs.readyTitle')}
          </h3>
          <p className="text-xl text-gray-800 mb-8" dir={language === 'ar' ? 'rtl' : 'ltr'}>
            {t('whyUs.readyDesc')}
          </p>
          <button className="px-12 py-4 bg-black text-white rounded-full hover:bg-gray-900 transition-all duration-300 text-lg font-medium shadow-lg hover:shadow-xl transform hover:scale-105">
            {t('whyUs.contactNow')}
          </button>
        </div>
      </div>
    </section>
  );
}
