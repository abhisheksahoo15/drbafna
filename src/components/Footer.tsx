import { MapPin, Phone, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          <div className="space-y-4">
            <h4 className="text-white text-xl font-bold mb-6">Dr. Chander Bafna</h4>
            <p className="text-slate-400 text-sm leading-relaxed">
              MD Internal Medicine<br/>
              Physician by choice, diabetology and infectious disease enthusiast.
            </p>
            <div className="flex items-center space-x-4 pt-4">
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-primary-600 hover:text-white transition-colors">
                <span className="font-bold text-sm">X</span>
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-primary-600 hover:text-white transition-colors">
                <span className="font-bold text-sm">IN</span>
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-primary-600 hover:text-white transition-colors">
                <span className="font-bold text-sm">FB</span>
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-white text-lg font-bold mb-6">Quick Links</h4>
            <ul className="space-y-3 text-sm">
              <li><a href="#about" className="hover:text-primary-500 transition-colors">About Dr. Bafna</a></li>
              <li><a href="#specialties" className="hover:text-primary-500 transition-colors">Specialties</a></li>
              <li><a href="#education" className="hover:text-primary-500 transition-colors">Health Education</a></li>
              <li><a href="#faq" className="hover:text-primary-500 transition-colors">FAQ</a></li>
              <li><a href="#" className="hover:text-primary-500 transition-colors">Create ABHA Card</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white text-lg font-bold mb-6">Clinic Info</h4>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start space-x-3">
                <MapPin size={18} className="text-primary-500 shrink-0 mt-0.5" />
                <span>Bhilai / Durg,<br/>Chhattisgarh, India</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone size={18} className="text-primary-500 shrink-0" />
                <span>+91 98765 43210</span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail size={18} className="text-primary-500 shrink-0" />
                <span>consult@drbafna.com</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white text-lg font-bold mb-6">Working Hours</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex justify-between border-b border-slate-800 pb-2">
                <span>Mon - Fri</span>
                <span className="text-white">9:00 AM - 7:00 PM</span>
              </li>
              <li className="flex justify-between border-b border-slate-800 pb-2">
                <span>Saturday</span>
                <span className="text-white">9:00 AM - 2:00 PM</span>
              </li>
              <li className="flex justify-between pb-2">
                <span>Sunday</span>
                <span className="text-primary-500 font-semibold">Closed</span>
              </li>
            </ul>
          </div>

        </div>

        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-slate-500">
          <p>&copy; {new Date().getFullYear()} Dr. Chander Bafna. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
