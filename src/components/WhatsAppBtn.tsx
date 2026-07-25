import { motion } from 'framer-motion';

export default function WhatsAppBtn() {
  return (
    <motion.a
      href="https://wa.me/919876543210?text=Hello%20Dr.%20Bafna,%20I%20would%20like%20to%20book%20a%20consultation."
      target="_blank"
      rel="noopener noreferrer"
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      className="fixed bottom-6 left-6 z-50 bg-[#25D366] text-white w-14 h-14 rounded-full flex items-center justify-center shadow-2xl transition-transform"
      title="Chat with us on WhatsApp"
    >
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8">
        <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.096-1.332-.111-.33-.103-1.053-.387-2.145-1.4-1.089-1.011-1.89-2.283-2.13-2.613-.24-.332-.573-.974-.56-1.57.013-.597.333-.902.455-1.026.113-.115.28-.168.423-.178.136-.008.236-.006.335.215.111.246.398.97.433 1.043.036.074.07.164.015.27-.054.107-.113.167-.222.295-.107.126-.226.264-.32.378-.106.126-.22.264-.101.472.119.208.529.877 1.135 1.417.784.698 1.439.914 1.644 1.009.205.095.324.08.446-.058.122-.138.529-.624.67-.84.14-.215.28-.178.472-.107.192.072 1.206.568 1.41.673.205.105.342.155.392.242.049.086.049.508-.095.913z"></path>
      </svg>
    </motion.a>
  );
}
