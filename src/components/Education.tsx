import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const articles = [
  {
    image: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?q=80&w=2000&auto=format&fit=crop',
    title: 'Type Diabetes Tied Nearly Triple Risk: Understanding Long-Term Health...',
    excerpt: 'Learn how type diabetes tied nearly triple risk of serious health complications and discover why early diagnosis, blood sugar control, and...',
    category: 'Diabetes'
  },
  {
    image: 'https://images.unsplash.com/photo-1631549916768-4119b2e5f926?q=80&w=2000&auto=format&fit=crop',
    title: 'GLP-1 Medications for Weight Loss: Transforming Obesity Care Beyond...',
    excerpt: 'Discover how GLP-1 medications are transforming obesity care, offering effective non-surgical weight loss and reshaping the ro...',
    category: 'Obesity Care'
  },
  {
    image: 'https://images.unsplash.com/photo-1581056771107-24ca5f033842?q=80&w=2000&auto=format&fit=crop',
    title: 'टाइप डायबिटीज़ से जुड़ा लगभग तीन गुना बढ़ा जोखिम: दीर्घकालिक स्वास्थ्य जटिलताएँ और...',
    excerpt: 'जानें कि टाइप डायबिटीज़ गंभीर स्वास्थ्य जटिलताओं के लगभग तीन गुना बढ़े जोखिम से कैसे जुड़ी है और क्यों समय पर निदान, रक्त शर्करा नियंत्रण व निवारक देखभाल...',
    category: 'Diabetes'
  }
];

export default function Education() {
  return (
    <section id="education" className="py-24 bg-slate-50 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-sm font-bold text-teal-600 tracking-widest uppercase mb-2">Knowledge Base</h2>
            <h3 className="text-3xl md:text-4xl font-extrabold text-slate-900">Health Education</h3>
          </div>
          <button className="hidden md:flex items-center space-x-2 text-primary-600 font-semibold hover:text-primary-700 transition-colors">
            <span>View all articles</span>
            <ArrowRight size={18} />
          </button>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {articles.map((article, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 border border-slate-100 flex flex-col group"
            >
              <div className="relative h-56 overflow-hidden">
                <img 
                  src={article.image} 
                  alt={article.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm text-xs font-bold px-3 py-1 rounded-full text-teal-600 shadow-sm">
                  {article.category}
                </div>
              </div>
              <div className="p-6 flex-1 flex flex-col">
                <h4 className="text-xl font-bold text-slate-900 mb-3 leading-tight group-hover:text-primary-600 transition-colors">
                  {article.title}
                </h4>
                <p className="text-slate-600 text-sm leading-relaxed mb-6 flex-1">
                  {article.excerpt}
                </p>
                <button className="text-primary-600 font-semibold text-sm flex items-center space-x-2 w-max group/btn">
                  <span>Read more</span>
                  <ArrowRight size={16} className="group-hover/btn:translate-x-1 transition-transform" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
