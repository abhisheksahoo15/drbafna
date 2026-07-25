import React from 'react';
import { motion } from 'framer-motion';
import { Activity, Heart, Droplet, Stethoscope, Pill, Brain, Bone, Thermometer } from 'lucide-react';

const specialties = [
  { name: 'Fatty Liver', icon: <Activity /> },
  { name: 'Heart Disease', icon: <Heart /> },
  { name: 'Diabetes', icon: <Droplet /> },
  { name: 'Kidney Disease', icon: <Stethoscope /> },
  { name: 'Cervical pain', icon: <Bone /> },
  { name: 'High Blood Pressure', icon: <Activity /> },
  { name: 'Tuberculosis', icon: <Thermometer /> },
  { name: 'Cholesterol', icon: <Activity /> },
  { name: 'Migraine', icon: <Brain /> },
  { name: 'Arthritis', icon: <Bone /> },
  { name: 'Jaundice', icon: <Pill /> },
];

export default function Specialties() {
  return (
    <section id="specialties" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-sm font-bold text-teal-600 tracking-widest uppercase mb-2">Expertise</h2>
          <h3 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4">Medical Specialties We Offer</h3>
          <p className="text-slate-600 text-lg">Comprehensive care across a wide range of internal medicine and diabetology disciplines.</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {specialties.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: idx * 0.05 }}
              whileHover={{ y: -5 }}
              className="group bg-slate-50 border border-slate-100 p-6 rounded-2xl hover:bg-white hover:shadow-xl hover:shadow-teal-900/5 transition-all cursor-pointer flex flex-col items-center text-center space-y-4"
            >
              <div className="w-14 h-14 bg-teal-50 text-teal-600 rounded-xl flex items-center justify-center group-hover:bg-teal-600 group-hover:text-white transition-colors duration-300">
                {React.cloneElement(item.icon as React.ReactElement, { size: 28 } as any)}
              </div>
              <h4 className="font-semibold text-slate-800">{item.name}</h4>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
