export default function Logo({ className = "w-10 h-10" }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      {/* Speech Bubble / Stethoscope Tubing */}
      <path 
        d="M20 50 C20 20, 25 15, 50 15 C75 15, 80 20, 80 50 C80 80, 70 85, 50 85 L35 85 L25 95 L25 80 C20 75, 20 60, 20 50 Z" 
        stroke="#0c4a6e" 
        strokeWidth="6" 
        strokeLinecap="round" 
        strokeLinejoin="round" 
        fill="white"
      />
      {/* Earpieces */}
      <path d="M25 15 L25 10" stroke="#0c4a6e" strokeWidth="6" strokeLinecap="round" />
      <path d="M75 15 L75 10" stroke="#0c4a6e" strokeWidth="6" strokeLinecap="round" />
      <circle cx="25" cy="8" r="4" fill="#0c4a6e" />
      <circle cx="75" cy="8" r="4" fill="#0c4a6e" />
      
      {/* Chat Dots */}
      <circle cx="35" cy="50" r="5" fill="#0ea5e9" />
      <circle cx="50" cy="50" r="5" fill="#0ea5e9" />
      <circle cx="65" cy="50" r="5" fill="#0ea5e9" />
    </svg>
  );
}
