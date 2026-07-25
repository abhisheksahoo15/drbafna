import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { Activity } from 'lucide-react';

export default function Loader({ onComplete }: { onComplete: () => void }) {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false);
      setTimeout(onComplete, 800); // Wait for exit animation to finish
    }, 2000);
    return () => clearTimeout(timer);
  }, [onComplete]);

  if (!isVisible) return null;

  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, y: -100 }}
      transition={{ duration: 0.8, ease: "easeInOut" }}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-slate-900 text-white overflow-hidden"
    >
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="flex flex-col items-center"
      >
        <motion.div 
          animate={{ scale: [1, 1.2, 1] }} 
          transition={{ repeat: Infinity, duration: 1.5 }}
          className="mb-6 text-teal-400"
        >
          <Activity size={64} />
        </motion.div>
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-2 text-center">
          Dr. Chander Bafna
        </h1>
        <p className="text-teal-400 font-medium tracking-widest uppercase text-sm">
          Healing with Compassion
        </p>
      </motion.div>
      <motion.div 
        initial={{ width: 0 }}
        animate={{ width: "200px" }}
        transition={{ duration: 1.5, delay: 0.2, ease: "easeInOut" }}
        className="h-1 bg-gradient-to-r from-teal-400 to-primary-500 mt-10 rounded-full"
      />
    </motion.div>
  );
}
