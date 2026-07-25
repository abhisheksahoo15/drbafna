import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    question: "How often should I get my blood sugar levels checked?",
    answer: "If you have diabetes, you should check your blood sugar levels as often as recommended by your doctor, usually daily or multiple times a day. For general screening, adults over 35 should be tested every 3 years."
  },
  {
    question: "What are the early signs of fatty liver disease?",
    answer: "Often there are no symptoms in the early stages. However, some people may experience fatigue, discomfort in the upper right side of the abdomen, or unexplained weight loss. Regular check-ups and ultrasound are key."
  },
  {
    question: "Can type 2 diabetes be reversed?",
    answer: "While there is no cure, type 2 diabetes can go into remission through significant weight loss, a healthy diet, and regular exercise, allowing some people to manage their blood sugar without medication."
  },
  {
    question: "What should I bring to my first consultation?",
    answer: "Please bring any previous medical records, recent lab test results, a list of your current medications (including supplements), and your ABHA card if you have one."
  },
  {
    question: "Do you offer tele-consultations?",
    answer: "Yes, tele-consultations are available for follow-up appointments and discussing test results. Please contact our front desk to schedule an online appointment."
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-24 bg-white relative">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-sm font-bold text-teal-600 tracking-widest uppercase mb-2">Clarifications</h2>
          <h3 className="text-3xl md:text-4xl font-extrabold text-slate-900">What Your Doctor Says (FAQ)</h3>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className={`border rounded-2xl overflow-hidden transition-colors ${openIndex === idx ? 'border-primary-200 bg-primary-50/30' : 'border-slate-200 bg-white'}`}
            >
              <button 
                onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
                className="w-full text-left px-6 py-5 flex items-center justify-between focus:outline-none"
              >
                <span className="font-semibold text-slate-900 pr-4">{faq.question}</span>
                <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-transform duration-300 ${openIndex === idx ? 'bg-primary-100 text-primary-600 rotate-180' : 'bg-slate-100 text-slate-500'}`}>
                  <ChevronDown size={18} />
                </div>
              </button>
              
              <AnimatePresence>
                {openIndex === idx && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="px-6 pb-6 pt-2 text-slate-600 leading-relaxed">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
