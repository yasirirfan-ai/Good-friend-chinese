
import React from 'react';
import { Heart } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-stone-100 py-32">
      <div className="container mx-auto px-6">
        <div className="flex flex-col items-center text-center">
          <div className="w-16 h-16 border border-navy/10 flex items-center justify-center rounded-full mb-12">
            <span className="text-2xl font-serif text-vermilion">友</span>
          </div>
          
          <h2 className="text-4xl md:text-6xl font-serif italic text-navy mb-16">See you at <span className="not-italic font-normal">the table.</span></h2>
          
          <div className="flex flex-wrap justify-center gap-12 mb-24">
            <a href="#menu" className="text-[10px] font-bold uppercase tracking-[0.4em] text-stone-400 hover:text-vermilion transition-colors">Classic Menu</a>
            <a href="#seafood" className="text-[10px] font-bold uppercase tracking-[0.4em] text-stone-400 hover:text-vermilion transition-colors">Daily Catch</a>
            <a href="#about" className="text-[10px] font-bold uppercase tracking-[0.4em] text-stone-400 hover:text-vermilion transition-colors">Heritage</a>
            <a href="#contact" className="text-[10px] font-bold uppercase tracking-[0.4em] text-stone-400 hover:text-vermilion transition-colors">Directions</a>
          </div>

          <div className="w-full h-px bg-stone-100 mb-12" />
          
          <div className="w-full flex flex-col md:flex-row justify-between items-center gap-8">
            <p className="text-[9px] font-bold uppercase tracking-[0.3em] text-stone-300 italic">
              © 2024 GOOD FRIEND CHINESE & SEAFOOD. BIRMINGHAM, ALABAMA.
            </p>
            <div className="flex items-center gap-4">
               <Heart size={14} className="text-vermilion" />
               <span className="text-[9px] font-bold uppercase tracking-[0.3em] text-stone-400">Hand-crafted in Alabama</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
