
import React from 'react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-32 md:py-64 bg-white relative">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-24 lg:gap-48">
          <div className="lg:w-1/2 space-y-12">
            <div className="inline-block">
              <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-vermilion block mb-4">Our Heritage</span>
              <div className="w-16 h-px bg-stone-200" />
            </div>

            <h2 className="text-6xl md:text-8xl font-serif italic text-navy leading-[1.1]">
              Crafted with <br />
              <span className="font-normal not-italic text-vermilion">Patience.</span>
            </h2>

            <div className="space-y-8 text-stone-500 text-lg font-light leading-relaxed max-w-xl">
              <p>
                In our kitchen, the wok is more than a tool; it's a legacy. Every dish is a testament to the decades spent perfecting the art of heat and seasoning.
              </p>
              <p>
                We believe that good food is like a good friend—it should be consistent, welcoming, and leave you feeling nourished. From our family to yours, we bring the best of both worlds to Huffman Road.
              </p>
            </div>

            <div className="pt-8 flex items-center gap-8">
              <div className="text-center">
                <span className="text-4xl font-serif text-navy block mb-1">1988</span>
                <span className="text-[9px] font-bold uppercase tracking-widest text-stone-400">Founded</span>
              </div>
              <div className="w-px h-12 bg-stone-100" />
              <div className="text-center">
                <span className="text-4xl font-serif text-navy block mb-1">Wok Hei</span>
                <span className="text-[9px] font-bold uppercase tracking-widest text-stone-400">Technique</span>
              </div>
            </div>
          </div>

          <div className="lg:w-1/2 relative">
            <div className="relative aspect-[3/4] rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&q=80&w=1200"
                alt="Wok Cooking Heritage"
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000"
                onError={(e) => {
                  e.currentTarget.src = "https://placehold.co/1200x1200/0a1128/white?text=Our+Heritage";
                }}
              />
            </div>
            {/* Minimalist floating card */}
            <div className="absolute -bottom-12 -left-12 bg-[#f8f6f2] p-12 shadow-xl elegant-border hidden lg:block">
              <h4 className="text-4xl font-serif italic text-navy mb-4">Fine-tuned <br /> flavors.</h4>
              <p className="text-[10px] font-bold text-stone-400 uppercase tracking-widest max-w-[140px] leading-loose">The secret lies in the balance of soy, salt, and spice.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
