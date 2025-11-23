import { MessageCircle } from 'lucide-react';

export default function WhatsAppButton() {
  const phoneNumber = '996537607389';
  const message = 'مرحباً، أرغب في الاستفسار عن خدمات الميكروسمنت';

  const handleClick = () => {
    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  };

  return (
    <>
      <button
        onClick={handleClick}
        className="fixed bottom-8 right-8 w-16 h-16 bg-[#25D366] text-white rounded-full shadow-2xl hover:shadow-3xl transition-all duration-300 flex items-center justify-center z-50 hover:scale-110 group"
        aria-label="WhatsApp Contact"
      >
        <MessageCircle className="w-8 h-8 group-hover:scale-110 transition-transform" />
        <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full animate-pulse"></span>
      </button>

      <div className="fixed bottom-28 right-8 bg-white rounded-2xl shadow-xl p-4 z-40 max-w-xs hidden group-hover:block">
        <p className="text-[#4A4640] font-medium mb-1 text-right">
          تحدث معنا على واتساب
        </p>
        <p className="text-sm text-[#6B6560] text-right">
          نرد عادة خلال دقائق
        </p>
      </div>
    </>
  );
}
