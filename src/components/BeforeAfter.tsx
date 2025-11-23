import { useState } from 'react';

const projects = [
  {
    id: 1,
    title: 'غرفة المعيشة',
    before: '/4.png',
    after: '/5.png'
  },
  {
    id: 2,
    title: 'الحمام',
    before: '/7.png',
    after: '/13.png'
  },
  {
    id: 3,
    title: 'المطبخ',
    before: 'https://images.pexels.com/photos/1599791/pexels-photo-1599791.jpeg?auto=compress&cs=tinysrgb&w=800',
    after: 'https://images.pexels.com/photos/2062426/pexels-photo-2062426.jpeg?auto=compress&cs=tinysrgb&w=800'
  }
];

export default function BeforeAfter() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section id="projects" className="py-24 bg-gray-950">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-light text-white mb-4">
            التحول المذهل
          </h2>
          <p className="text-xl text-gray-400">معرض الأعمال</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {projects.map((project, index) => (
            <button
              key={project.id}
              onClick={() => setActiveIndex(index)}
              className={`text-center p-6 rounded-2xl transition-all duration-300 ${
                activeIndex === index
                  ? 'bg-white text-black shadow-xl scale-105'
                  : 'bg-gray-800 text-white hover:bg-gray-700'
              }`}
            >
              <h3 className="text-2xl font-medium">{project.title}</h3>
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="group relative overflow-hidden rounded-3xl shadow-2xl aspect-[4/3]">
            <img
              src={projects[activeIndex].before}
              alt="Before"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute top-6 left-6 bg-white/90 backdrop-blur-sm px-6 py-3 rounded-full">
              <span className="text-[#4A4640] font-medium text-lg">قبل</span>
            </div>
          </div>

          <div className="group relative overflow-hidden rounded-3xl shadow-2xl aspect-[4/3]">
            <img
              src={projects[activeIndex].after}
              alt="After"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute top-6 right-6 bg-[#4A4640] px-6 py-3 rounded-full">
              <span className="text-white font-medium text-lg">بعد</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
