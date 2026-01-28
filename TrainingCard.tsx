
import React from 'react';
import { TrainingStyle } from '../types';

interface TrainingCardProps {
  style: TrainingStyle;
}

const TrainingCard: React.FC<TrainingCardProps> = ({ style }) => {
  return (
    <div className="group relative overflow-hidden card-gradient rounded-3xl p-8 flex flex-col items-center justify-center transition-all hover:border-[#D9FF00]/50 hover:scale-[1.02]">
      {/* Background Icon Watermark */}
      <div className="absolute top-4 right-4 opacity-10 group-hover:opacity-20 transition-opacity">
         <div className="text-[#D9FF00]">
           <svg viewBox="0 0 24 24" className="w-12 h-12 fill-current">
             <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
           </svg>
         </div>
      </div>

      <div className="bg-[#1A1A1A] p-5 rounded-2xl mb-6 group-hover:bg-[#222] transition-colors">
        {style.icon}
      </div>
      
      <h3 className="text-white text-xl font-black tracking-wider mb-1 uppercase">
        {style.title}
      </h3>
      <p className="text-gray-500 text-xs font-bold tracking-widest uppercase">
        {style.subtitle}
      </p>
    </div>
  );
};

export default TrainingCard;
