
import React from 'react';

const Logo: React.FC<{ className?: string }> = ({ className = "h-10" }) => {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <div className="bg-[#D9FF00] p-2 rounded-xl flex items-center justify-center">
        <svg 
          viewBox="0 0 24 24" 
          className="w-6 h-6 text-black fill-current"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
        </svg>
      </div>
      <h1 className="text-white text-3xl font-black tracking-tighter">
        SUPRA<span className="text-[#D9FF00]">PLAN</span>
      </h1>
    </div>
  );
};

export default Logo;
