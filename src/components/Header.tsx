import { Calendar } from 'lucide-react';
import { motion } from 'framer-motion';
import Logo from './Logo';

export default function Header() {
  return (
    <motion.header 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-0 left-0 right-0 z-50 glass-card mx-4 mt-4 rounded-2xl px-6 py-4 flex items-center justify-between"
    >
      <div className="flex items-center space-x-3 cursor-pointer">
        <div className="w-10 h-10 flex items-center justify-center">
          <Logo className="w-10 h-10" />
        </div>
        <div>
          <h1 className="font-bold text-slate-900 text-lg leading-tight">Dr. Chander Bafna</h1>
          <p className="text-xs text-primary-600 font-medium tracking-wide">MD Internal Medicine</p>
        </div>
      </div>
      
      <nav className="hidden md:flex items-center space-x-8 text-sm font-medium text-slate-600">
        <a href="#about" className="hover:text-primary-600 transition-colors">About</a>
        <a href="#specialties" className="hover:text-primary-600 transition-colors">Specialties</a>
        <a href="#education" className="hover:text-primary-600 transition-colors">Health Education</a>
        <a href="#faq" className="hover:text-primary-600 transition-colors">FAQ</a>
      </nav>

      <a href="#contact" className="bg-primary-600 hover:bg-primary-700 text-white px-5 py-2.5 rounded-xl text-sm font-medium transition-all shadow-md hover:shadow-lg flex items-center space-x-2">
        <Calendar size={18} />
        <span className="hidden sm:inline">Request Consultation</span>
      </a>
    </motion.header>
  );
}
