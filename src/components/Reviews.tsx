import { Star } from 'lucide-react';

const reviews = [
  {
    name: 'أحمد السعيد',
    nameEn: 'Ahmed Al-Saeed',
    rating: 5,
    text: 'عمل احترافي وجودة ممتازة. الميكروسمنت غير تمامًا شكل منزلي وأصبح أكثر عصرية وفخامة',
    project: 'فيلا سكنية - الرياض'
  },
  {
    name: 'فاطمة محمد',
    nameEn: 'Fatima Mohammed',
    rating: 5,
    text: 'التشطيب رائع والفريق متعاون جدًا. أنصح بهم بشدة لأي مشروع ميكروسمنت',
    project: 'شقة - جدة'
  },
  {
    name: 'خالد العتيبي',
    nameEn: 'Khaled Al-Otaibi',
    rating: 5,
    text: 'سرعة في الإنجاز ودقة في التنفيذ. النتيجة فاقت توقعاتي بكثير',
    project: 'مكتب تجاري - الدمام'
  },
  {
    name: 'نورة الدوسري',
    nameEn: 'Noura Al-Dosari',
    rating: 5,
    text: 'الميكروسمنت في الحمام رائع ومقاوم للماء بشكل ممتاز. تجربة مميزة',
    project: 'فيلا - الخبر'
  }
];

export default function Reviews() {
  return (
    <section className="py-24 bg-gray-950">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-5xl md:text-6xl font-light text-white mb-4">
            آراء العملاء
          </h2>
          <p className="text-xl text-gray-400">Customer Reviews</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {reviews.map((review, index) => (
            <div
              key={index}
              className="bg-gray-900 rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 border border-gray-800"
            >
              <div className="flex items-center justify-between mb-6">
                <div className="text-right">
                  <h4 className="text-xl font-medium text-white">
                    {review.name}
                  </h4>
                  <p className="text-sm text-gray-400">{review.nameEn}</p>
                </div>
                <div className="flex gap-1">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-5 h-5 fill-yellow-400 text-yellow-400"
                    />
                  ))}
                </div>
              </div>

              <p className="text-gray-300 leading-relaxed mb-4 text-right">
                "{review.text}"
              </p>

              <div className="pt-4 border-t border-gray-700">
                <p className="text-sm text-gray-400 text-right">
                  {review.project}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="inline-flex items-center gap-2 bg-white text-black px-8 py-4 rounded-full">
            <Star className="w-6 h-6 fill-yellow-400 text-yellow-400" />
            <span className="text-2xl font-medium">4.9/5</span>
            <span className="text-lg opacity-90">من 200+ عميل راضٍ</span>
          </div>
        </div>
      </div>
    </section>
  );
}
