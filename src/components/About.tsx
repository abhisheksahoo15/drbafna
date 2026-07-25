import { motion } from 'framer-motion';
import { ShieldCheck, HeartHandshake, Sparkles } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10 grid lg:grid-cols-2 gap-16 items-center">
        
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, type: "spring", stiffness: 70 }}
          className="relative"
        >
          <div className="aspect-square md:aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl relative border-4 border-slate-50">
            <img 
              src="/doctor.png" 
              alt="Dr. Chander Bafna" 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-primary-900/10 mix-blend-multiply"></div>
          </div>
          <motion.div 
            animate={{ y: [0, -10, 0] }}
            transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
            className="absolute -bottom-10 -right-10 bg-white p-6 rounded-2xl shadow-xl border border-slate-100 max-w-xs hidden md:block"
          >
            <div className="flex items-center space-x-4 mb-2">
              <div className="bg-primary-100 text-primary-600 p-3 rounded-full">
                <ShieldCheck size={24} />
              </div>
              <h4 className="font-bold text-slate-900">Trusted Expertise</h4>
            </div>
            <p className="text-sm text-slate-600">Recognized as one of the best professional diabetologists in the region.</p>
          </motion.div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.2, type: "spring", stiffness: 70 }}
          className="space-y-6"
        >
          <h2 className="text-sm font-bold text-teal-600 tracking-widest uppercase mb-2 flex items-center space-x-2">
            <Sparkles size={16} />
            <span>About Dr. Bafna</span>
          </h2>
          <h3 className="text-3xl md:text-5xl font-extrabold text-slate-900 leading-tight">
            Compassionate Care for Your Peace of Mind
          </h3>
          <p className="text-lg text-slate-600 leading-relaxed font-medium">
            Dr. Chander Bafna is widely regarded as one of the best professional diabetologists, combining cutting-edge medical science with deep empathy.
          </p>
          <div className="bg-primary-50 border-l-4 border-primary-500 p-6 rounded-r-2xl my-6">
            <p className="text-primary-900 italic font-medium flex items-start">
              <HeartHandshake className="shrink-0 mr-3 mt-1 text-primary-500" size={24} />
              "Your health anxiety is completely valid, but you don't have to face it alone. Please feel free to reach out to me. My clinic is a safe space for you to discuss your health without fear or judgment."
            </p>
          </div>
          <p className="text-slate-600 leading-relaxed">
            Whether you're struggling with newly diagnosed diabetes, managing chronic conditions, or just feeling uncertain about your symptoms, taking the first step can be daunting. Dr. Bafna is here to listen, support, and guide you towards a healthier, stress-free life.
          </p>

          <div className="grid gap-4 sm:grid-cols-2 mt-10">
            <div className="rounded-3xl bg-slate-50 border border-slate-200 p-6 shadow-sm">
              <p className="text-xs uppercase tracking-[0.25em] text-teal-600 font-semibold mb-3">Founder's Note</p>
              <p className="text-sm text-slate-600">Dr. Bafna blends modern diabetic care with a warm, patient-first practice that feels like family.</p>
            </div>
            <div className="rounded-3xl bg-slate-50 border border-slate-200 p-6 shadow-sm">
              <p className="text-xs uppercase tracking-[0.25em] text-teal-600 font-semibold mb-3">Clinic Highlights</p>
              <p className="text-sm text-slate-600">Expertise in diabetes, lipid disorders, and preventive wellness, with a focus on long-term results.</p>
            </div>
            <div className="rounded-3xl bg-slate-50 border border-slate-200 p-6 shadow-sm">
              <p className="text-xs uppercase tracking-[0.25em] text-teal-600 font-semibold mb-3">Patient Promise</p>
              <p className="text-sm text-slate-600">Clear communication, quick follow-up, and treatment plans designed around your life.</p>
            </div>
            <div className="rounded-3xl bg-slate-50 border border-slate-200 p-6 shadow-sm">
              <p className="text-xs uppercase tracking-[0.25em] text-teal-600 font-semibold mb-3">Interesting Fact</p>
              <p className="text-sm text-slate-600">Dr. Bafna uses digital charts and in-clinic coaching to make every visit calm, confident, and helpful.</p>
            </div>
          </div>
          
          <div className="pt-6">
            <a href="#contact" className="inline-flex items-center justify-center space-x-2 bg-slate-900 hover:bg-slate-800 text-white px-8 py-4 rounded-xl font-semibold transition-all shadow-lg hover:-translate-y-1">
              <span>Talk to the Doctor</span>
            </a>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
