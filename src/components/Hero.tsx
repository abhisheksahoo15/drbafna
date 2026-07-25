import { motion } from 'framer-motion';
import { Activity, ShieldCheck, HeartPulse } from 'lucide-react';

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.1 }
    }
  };

  const itemVariants: any = {
    hidden: { y: 40, opacity: 0, scale: 0.95 },
    visible: { 
      y: 0, 
      opacity: 1,
      scale: 1,
      transition: { type: "spring", stiffness: 120, damping: 14 }
    }
  };

  return (
    <section className="relative min-h-screen pt-32 pb-20 overflow-hidden flex items-center bg-gradient-primary">
      {/* Decorative blurred blobs */}
      <div className="absolute top-20 -left-40 w-96 h-96 bg-primary-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
      <div className="absolute top-40 -right-40 w-96 h-96 bg-teal-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
      <div className="absolute -bottom-20 left-20 w-96 h-96 bg-blue-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-4000"></div>

      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center relative z-10">
        
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-8"
        >
          <motion.div variants={itemVariants} className="inline-flex items-center space-x-2 bg-white/60 backdrop-blur-sm border border-slate-200 px-4 py-2 rounded-full shadow-sm">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-teal-500"></span>
            </span>
            <span className="text-sm font-semibold text-slate-700">Accepting New Patients</span>
          </motion.div>

          <motion.h1 variants={itemVariants} className="text-5xl lg:text-7xl font-extrabold text-slate-900 tracking-tight leading-[1.1]">
            Expert Care for a <br/>
            <span className="text-gradient">Healthier Tomorrow</span>
          </motion.h1>

          <motion.p variants={itemVariants} className="text-lg text-slate-600 max-w-lg leading-relaxed">
            Welcome to the practice of Dr. Chander Bafna. Combining years of expertise in Internal Medicine & Diabetology with a compassionate, patient-first approach.
          </motion.p>

          <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4">
            <a href="#contact" className="bg-primary-600 hover:bg-primary-700 text-white px-8 py-4 rounded-xl font-semibold transition-all shadow-lg shadow-primary-600/30 hover:shadow-xl hover:shadow-primary-600/40 hover:-translate-y-1 text-center inline-block">
              Book Appointment
            </a>
            <a href="#contact" className="bg-white hover:bg-slate-50 text-slate-800 border border-slate-200 px-8 py-4 rounded-xl font-semibold transition-all shadow-sm hover:shadow-md hover:-translate-y-1 flex items-center justify-center space-x-2">
              <ShieldCheck size={20} className="text-primary-600" />
              <span>Create ABHA Card</span>
            </a>
          </motion.div>

          <motion.div variants={itemVariants} className="grid gap-4 sm:grid-cols-3 mt-6">
            <div className="rounded-3xl bg-white/90 border border-slate-200 p-5 shadow-sm transition-transform duration-300 hover:-translate-y-1">
              <p className="text-xs uppercase tracking-[0.25em] text-teal-600 font-semibold mb-2">Precision Care</p>
              <p className="text-sm text-slate-600">Customized diabetes plans built around your lifestyle.</p>
            </div>
            <div className="rounded-3xl bg-white/90 border border-slate-200 p-5 shadow-sm transition-transform duration-300 hover:-translate-y-1">
              <p className="text-xs uppercase tracking-[0.25em] text-teal-600 font-semibold mb-2">Digital Monitoring</p>
              <p className="text-sm text-slate-600">Modern tools for fast, seamless follow-up and support.</p>
            </div>
            <div className="rounded-3xl bg-white/90 border border-slate-200 p-5 shadow-sm transition-transform duration-300 hover:-translate-y-1">
              <p className="text-xs uppercase tracking-[0.25em] text-teal-600 font-semibold mb-2">Compassion First</p>
              <p className="text-sm text-slate-600">A caring approach that makes every patient feel heard.</p>
            </div>
          </motion.div>
          
          <motion.div variants={itemVariants} className="pt-8 flex items-center space-x-8 border-t border-slate-200/60">
            <div className="flex items-center space-x-3">
              <div className="bg-teal-100 p-2 rounded-lg text-teal-600"><Activity size={24}/></div>
              <div>
                <p className="font-bold text-slate-900">10k+</p>
                <p className="text-xs text-slate-500 font-medium uppercase tracking-wider">Patients Treated</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <div className="bg-primary-100 p-2 rounded-lg text-primary-600"><HeartPulse size={24}/></div>
              <div>
                <p className="font-bold text-slate-900">14+ Yrs</p>
                <p className="text-xs text-slate-500 font-medium uppercase tracking-wider">Experience</p>
              </div>
            </div>
          </motion.div>

        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 50, scale: 0.9 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ duration: 1, delay: 0.3, type: "spring", stiffness: 70 }}
          className="relative lg:h-[600px] flex justify-center items-center"
        >
           <div className="relative w-full max-w-md aspect-[3/4] rounded-3xl overflow-hidden shadow-2xl border-4 border-white transform hover:scale-[1.02] transition-transform duration-500">
             <img 
               src="/hero.png" 
               alt="Dr. Chander Bafna" 
               className="w-full h-full object-cover object-top"
             />
             <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/20 to-transparent"></div>
             <div className="absolute bottom-6 left-6 right-6">
                <div className="glass-panel p-5 rounded-2xl border border-white/30 backdrop-blur-md">
                  <h3 className="text-xl font-bold text-slate-900">Dr. Chander Bafna</h3>
                  <p className="text-slate-700 text-sm font-medium mt-1">Best Diabetologist in your city</p>
                  <p className="text-primary-700 text-sm font-semibold tracking-wide uppercase mt-2">MD Internal Medicine</p>
                </div>
             </div>
           </div>
          {/* Small portrait linking to About section (place image in public/doctor-office.png) */}
          <div className="absolute -bottom-6 left-6">
            <a href="#about" aria-label="About Dr. Chander Bafna">
              <img src="/1612614572941_ProfilePic_dr-chander-bafna-bus-stand-durg-migraine-therapy-doctors.jpg" alt="Dr. Chander Bafna" className="w-20 h-20 rounded-full border-4 border-white object-cover shadow-lg" />
            </a>
          </div>
           
           {/* Floating badges */}
           <motion.div 
             animate={{ y: [0, -15, 0] }} 
             transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
             className="absolute top-10 -left-12 lg:-left-16 glass-card px-5 py-3 rounded-2xl flex items-center space-x-3 shadow-xl"
           >
             <span className="bg-green-100 text-green-600 p-2 rounded-full"><ShieldCheck size={22} /></span>
             <span className="font-bold text-sm text-slate-800">Verified License</span>
           </motion.div>
        </motion.div>

      </div>
    </section>
  );
}
