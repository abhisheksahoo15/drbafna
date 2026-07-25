import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, X, Send, Bot, User } from 'lucide-react';

const QA_DATABASE: Record<string, string> = {
  "hello": "Hello! I am Dr. Bafna's virtual assistant. How can I help you today?",
  "hi": "Hi there! How can I assist you with your health concerns?",
  "hours": "Our clinic is open Monday to Saturday, 9:00 AM to 7:00 PM. We are closed on Sundays.",
  "timing": "Our clinic is open Monday to Saturday, 9:00 AM to 7:00 PM. We are closed on Sundays.",
  "location": "We are located in Bhilai / Durg, Chhattisgarh, India.",
  "address": "We are located in Bhilai / Durg, Chhattisgarh, India.",
  "appointment": "You can book an appointment by filling out the contact form on this website, or by clicking the WhatsApp button.",
  "book": "You can book an appointment by filling out the contact form on this website, or by clicking the WhatsApp button.",
  "diabetes": "Dr. Bafna is one of the top diabetologists in the region. He specializes in Type 1, Type 2, and Gestational diabetes management.",
  "default": "I'm a virtual assistant and I might not understand everything. Please feel free to reach out to Dr. Bafna directly via WhatsApp or the contact form. He is always happy to listen!"
};

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{sender: 'bot'|'user', text: string}[]>([
    { sender: 'bot', text: "Hello! I am Dr. Bafna's virtual assistant. Ask me about clinic hours, location, or how to book an appointment." }
  ]);
  const [input, setInput] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (isOpen) scrollToBottom();
  }, [messages, isOpen]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMsg = input.trim();
    setMessages(prev => [...prev, { sender: 'user', text: userMsg }]);
    setInput('');

    // Simulate thinking delay
    setTimeout(() => {
      const lowerInput = userMsg.toLowerCase();
      let response = QA_DATABASE["default"];
      
      for (const [key, value] of Object.entries(QA_DATABASE)) {
        if (key !== "default" && lowerInput.includes(key)) {
          response = value;
          break;
        }
      }
      
      setMessages(prev => [...prev, { sender: 'bot', text: response }]);
    }, 600);
  };

  return (
    <>
      {/* Floating Chat Button */}
      <motion.button
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsOpen(true)}
        className={`fixed bottom-24 right-6 lg:bottom-6 lg:right-6 z-50 bg-slate-900 text-white w-14 h-14 rounded-full flex items-center justify-center shadow-2xl transition-transform ${isOpen ? 'hidden' : 'flex'}`}
      >
        <MessageCircle size={28} />
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.9 }}
            transition={{ type: "spring", stiffness: 100 }}
            className="fixed bottom-24 right-6 lg:bottom-6 lg:right-6 z-50 w-[90vw] max-w-sm h-[500px] bg-white rounded-2xl shadow-2xl flex flex-col border border-slate-200 overflow-hidden"
          >
            {/* Header */}
            <div className="bg-slate-900 text-white px-4 py-4 flex items-center justify-between shadow-md">
              <div className="flex items-center space-x-2">
                <Bot size={24} className="text-teal-400" />
                <div>
                  <h3 className="font-bold text-sm">Virtual Assistant</h3>
                  <p className="text-xs text-slate-300">Typically replies instantly</p>
                </div>
              </div>
              <button onClick={() => setIsOpen(false)} className="text-slate-300 hover:text-white transition-colors">
                <X size={20} />
              </button>
            </div>

            {/* Messages Area */}
            <div className="flex-1 p-4 overflow-y-auto bg-slate-50 space-y-4">
              {messages.map((msg, idx) => (
                <div key={idx} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`flex items-end space-x-2 max-w-[80%] ${msg.sender === 'user' ? 'flex-row-reverse space-x-reverse' : ''}`}>
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${msg.sender === 'user' ? 'bg-primary-600 text-white' : 'bg-slate-200 text-slate-700'}`}>
                      {msg.sender === 'user' ? <User size={16} /> : <Bot size={16} />}
                    </div>
                    <div className={`p-3 rounded-2xl text-sm shadow-sm ${msg.sender === 'user' ? 'bg-primary-600 text-white rounded-br-none' : 'bg-white border border-slate-100 text-slate-700 rounded-bl-none'}`}>
                      {msg.text}
                    </div>
                  </div>
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <form onSubmit={handleSend} className="p-3 bg-white border-t border-slate-100 flex items-center space-x-2">
              <input
                type="text"
                value={input}
                onChange={e => setInput(e.target.value)}
                placeholder="Type your question..."
                className="flex-1 bg-slate-100 text-sm px-4 py-2.5 rounded-full focus:outline-none focus:ring-2 focus:ring-primary-500"
              />
              <button 
                type="submit"
                disabled={!input.trim()}
                className="w-10 h-10 bg-primary-600 text-white rounded-full flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed transition-opacity"
              >
                <Send size={16} className="ml-1" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
