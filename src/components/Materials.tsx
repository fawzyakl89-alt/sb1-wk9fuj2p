import { useLanguage } from '../contexts/LanguageContext';

export default function Materials() {
  const { language, t } = useLanguage();

  const colors = [
    { nameKey: 'colors.lightGrey', nameEnKey: 'colors.lightGreyEn', hex: '#D4CEC5' },
    { nameKey: 'colors.warmBeige', nameEnKey: 'colors.warmBeigeEn', hex: '#E8E3DC' },
    { nameKey: 'colors.darkGrey', nameEnKey: 'colors.darkGreyEn', hex: '#6B6560' },
    { nameKey: 'colors.offWhite', nameEnKey: 'colors.offWhiteEn', hex: '#F5F1ED' },
    { nameKey: 'colors.earthBrown', nameEnKey: 'colors.earthBrownEn', hex: '#8B7F76' },
    { nameKey: 'colors.cementGrey', nameEnKey: 'colors.cementGreyEn', hex: '#9B9690' }
  ];

  const features = [
    'materials.feature1',
    'materials.feature2',
    'materials.feature3',
    'materials.feature4',
    'materials.feature5',
    'materials.feature6'
  ];
  return (
    <section className="py-24 bg-gray-950">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-5xl md:text-6xl font-light text-white mb-4">
            {t('materials.title')}
          </h2>
          <p className="text-xl text-gray-400">{t('materials.subtitle')}</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h3 className="text-3xl font-medium text-white mb-8" dir={language === 'ar' ? 'rtl' : 'ltr'}>
              {t('materials.colorsTitle')}
            </h3>
            <div className="grid grid-cols-3 gap-6">
              {colors.map((color, index) => (
                <div
                  key={index}
                  className="group cursor-pointer"
                >
                  <div
                    className="w-full aspect-square rounded-2xl shadow-lg mb-3 transition-all duration-300 group-hover:shadow-2xl group-hover:scale-110"
                    style={{ backgroundColor: color.hex }}
                  ></div>
                  <p className="text-white font-medium text-center text-sm">
                    {t(color.nameKey)}
                  </p>
                  <p className="text-gray-400 text-xs text-center">
                    {t(color.nameEnKey)}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-gray-900 rounded-3xl p-10 shadow-xl border border-gray-800">
            <h3 className="text-3xl font-medium text-white mb-8" dir={language === 'ar' ? 'rtl' : 'ltr'}>
              {t('materials.featuresTitle')}
            </h3>
            <ul className="space-y-4">
              {features.map((featureKey, index) => (
                <li
                  key={index}
                  className="flex items-center gap-4 text-lg text-gray-300"
                  dir={language === 'ar' ? 'rtl' : 'ltr'}
                >
                  <div className="flex-1" dir={language === 'ar' ? 'rtl' : 'ltr'}>{t(featureKey)}</div>
                  <div className="w-2 h-2 rounded-full bg-white"></div>
                </li>
              ))}
            </ul>

            <div className="mt-10 p-6 bg-gray-800 rounded-2xl">
              <p className="text-gray-300 leading-relaxed" dir={language === 'ar' ? 'rtl' : 'ltr'}>
                {t('materials.description')}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
