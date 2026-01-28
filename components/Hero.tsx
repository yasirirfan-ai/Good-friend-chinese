
import React from 'react';
import { ArrowDown } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#f8f6f2] pt-20">
      {/* Decorative vertical lines */}
      <div className="absolute left-1/4 top-0 w-px h-full bg-navy/5" />
      <div className="absolute right-1/4 top-0 w-px h-full bg-navy/5" />

      {/* Background ink wash effect */}
      <div className="absolute inset-0 ink-wash" />

      <div className="container mx-auto px-6 relative z-10 text-center">
        <div className="inline-block mb-12 animate-fade-in">
          <span className="text-[10px] font-bold uppercase tracking-[0.6em] text-stone-400 block mb-4">ESTABLISHED BIRMINGHAM</span>
          <div className="w-12 h-px bg-vermilion mx-auto" />
        </div>

        <h1 className="text-7xl md:text-[11rem] font-serif font-light leading-[0.9] tracking-tighter text-navy mb-16 italic">
          Taste the <br />
          <span className="font-normal not-italic tracking-normal">Traditional.</span>
        </h1>

        <div className="relative mx-auto w-full max-w-xl group">
          <div className="absolute inset-0 border border-navy/10 rounded-full scale-110 group-hover:scale-105 transition-transform duration-1000" />
          <div className="rounded-full overflow-hidden shadow-2xl relative aspect-square border-8 border-white">
            <img
              src="https://images.unsplash.com/photo-1552611052-33e04de081de?q=80&w=1000&auto=format&fit=crop"
              alt="Authentic Chinese Cuisine"
              className="w-full h-full object-cover transition-transform duration-[10s] group-hover:scale-110"
              onError={(e) => {
                e.currentTarget.src = "https://placehold.co/800x800/e63946/white?text=Authentic+Cuisine";
              }}
            />
          </div>

          {/* Floating Floating Labels */}
          <div className="absolute top-1/4 -left-12 lg:-left-24 bg-white px-8 py-4 shadow-xl elegant-border rounded-full hidden md:block animate-bounce-slow">
            <span className="text-[10px] font-bold uppercase tracking-widest text-navy">Authentic Wok</span>
          </div>
          <div className="absolute bottom-1/4 -right-12 lg:-right-24 bg-vermilion px-8 py-4 shadow-xl rounded-full hidden md:block text-white">
            <span className="text-[10px] font-bold uppercase tracking-widest">Fresh Seafood</span>
          </div>
        </div>

        <div className="mt-20 flex flex-col items-center">
          <p className="text-lg text-stone-500 font-light max-w-md mx-auto leading-relaxed mb-12">
            A harmonious blend of traditional Chinese craftsmanship and the freshest coastal flavors. Served with quiet excellence.
          </p>
          <a href="#menu" className="group flex flex-col items-center gap-4 text-navy">
            <span className="text-[10px] font-bold uppercase tracking-[0.5em] group-hover:text-vermilion transition-colors">Explore the Menu</span>
            <div className="p-3 border border-navy/10 rounded-full group-hover:border-vermilion transition-all">
              <ArrowDown size={18} className="group-hover:translate-y-1 transition-transform" />
            </div>
          </a>
        </div>
      </div>

      {/* Side vertical text - Asian influence */}
      <div className="absolute left-8 top-1/2 -translate-y-1/2 vertical-text text-[10px] font-bold tracking-[0.8em] text-stone-300 uppercase hidden lg:block">
        GOOD FRIEND • BIRMINGHAM • CHINESE SEAFOOD
      </div>
    </div>
  );
};

export default Hero;
