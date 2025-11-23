import { useState } from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

export default function ContactForm() {
  const { language, t } = useLanguage();
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    projectType: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <section className="py-24 bg-black" id="contact">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-5xl md:text-6xl font-light text-white mb-4">
            {t('contact.title')}
          </h2>
          <p className="text-xl text-gray-400">{t('contact.subtitle')}</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16">
          <div>
            <h3 className="text-3xl font-medium text-white mb-8" dir={language === 'ar' ? 'rtl' : 'ltr'}>
              {t('contact.startProject')}
            </h3>
            <p className="text-lg text-gray-300 mb-12 leading-relaxed" dir={language === 'ar' ? 'rtl' : 'ltr'}>
              {t('contact.formDesc')}
            </p>

            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-gray-800 rounded-2xl flex items-center justify-center flex-shrink-0">
                  <Phone className="w-6 h-6 text-white" />
                </div>
                <div dir={language === 'ar' ? 'rtl' : 'ltr'}>
                  <p className="text-sm text-gray-400 mb-1">{t('contact.call')}</p>
                  <p className="text-lg font-medium text-white" dir="ltr">
                    +996 53 760 7389
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-gray-800 rounded-2xl flex items-center justify-center flex-shrink-0">
                  <Mail className="w-6 h-6 text-white" />
                </div>
                <div dir={language === 'ar' ? 'rtl' : 'ltr'}>
                  <p className="text-sm text-gray-400 mb-1">{t('contact.email')}</p>
                  <p className="text-lg font-medium text-white">
                    artlab.ksa@outlook.com
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-gray-800 rounded-2xl flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-6 h-6 text-white" />
                </div>
                <div dir={language === 'ar' ? 'rtl' : 'ltr'}>
                  <p className="text-sm text-gray-400 mb-1">{t('contact.location')}</p>
                  <p className="text-lg font-medium text-white">
                    {t('contact.locationValue')}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-3xl p-8 shadow-xl border border-gray-800">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-white mb-2 font-medium" dir={language === 'ar' ? 'rtl' : 'ltr'}>
                  {t('contact.name')} *
                </label>
                <input
                  type="text"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full px-6 py-4 bg-gray-800 text-white rounded-2xl border-2 border-transparent focus:border-white outline-none transition-all"
                  placeholder={t('contact.namePlaceholder')}
                  dir={language === 'ar' ? 'rtl' : 'ltr'}
                />
              </div>

              <div>
                <label className="block text-white mb-2 font-medium" dir={language === 'ar' ? 'rtl' : 'ltr'}>
                  {t('contact.phone')} *
                </label>
                <input
                  type="tel"
                  name="phone"
                  required
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-6 py-4 bg-gray-800 text-white rounded-2xl border-2 border-transparent focus:border-white outline-none transition-all"
                  placeholder={t('contact.phonePlaceholder')}
                  dir="ltr"
                />
              </div>

              <div>
                <label className="block text-white mb-2 font-medium" dir={language === 'ar' ? 'rtl' : 'ltr'}>
                  {t('contact.email')}
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-6 py-4 bg-gray-800 text-white rounded-2xl border-2 border-transparent focus:border-white outline-none transition-all"
                  placeholder="example@email.com"
                  dir="ltr"
                />
              </div>

              <div>
                <label className="block text-white mb-2 font-medium" dir={language === 'ar' ? 'rtl' : 'ltr'}>
                  {t('contact.projectType')} *
                </label>
                <select
                  name="projectType"
                  required
                  value={formData.projectType}
                  onChange={handleChange}
                  className="w-full px-6 py-4 bg-gray-800 text-white rounded-2xl border-2 border-transparent focus:border-white outline-none transition-all"
                  dir={language === 'ar' ? 'rtl' : 'ltr'}
                >
                  <option value="">{t('contact.projectTypePlaceholder')}</option>
                  <option value="floors">{t('contact.projectTypeFloors')}</option>
                  <option value="walls">{t('contact.projectTypeWalls')}</option>
                  <option value="bathroom">{t('contact.projectTypeBathroom')}</option>
                  <option value="commercial">{t('contact.projectTypeCommercial')}</option>
                  <option value="other">{t('contact.projectTypeOther')}</option>
                </select>
              </div>

              <div>
                <label className="block text-white mb-2 font-medium" dir={language === 'ar' ? 'rtl' : 'ltr'}>
                  {t('contact.details')}
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={4}
                  className="w-full px-6 py-4 bg-gray-800 text-white rounded-2xl border-2 border-transparent focus:border-white outline-none transition-all resize-none"
                  placeholder={t('contact.detailsPlaceholder')}
                  dir={language === 'ar' ? 'rtl' : 'ltr'}
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full px-8 py-4 bg-white text-black rounded-2xl hover:bg-gray-200 transition-all duration-300 text-lg font-medium shadow-lg hover:shadow-xl transform hover:-translate-y-1 flex items-center justify-center gap-3"
              >
                <Send className="w-5 h-5" />
                {t('contact.submit')}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
