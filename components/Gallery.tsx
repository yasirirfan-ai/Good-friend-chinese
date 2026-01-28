
import React from 'react';
import { Camera, Heart, Utensils } from 'lucide-react';

const images = [
  { src: 'https://images.unsplash.com/photo-1525755662778-989d0524087e?auto=format&fit=crop&q=80&w=800', span: 'col-span-2 row-span-2', title: "Szechuan Specialties" },
  { src: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&q=80&w=600', span: 'col-span-1 row-span-1', title: 'Golden Fried Rice' },
  { src: 'https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?auto=format&fit=crop&q=80&w=600', span: 'col-span-1 row-span-1', title: 'Sizzling Shrimp' },
  { src: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&q=80&w=600', span: 'col-span-1 row-span-2', title: 'Fresh Steamed Fish' },
  { src: 'https://images.unsplash.com/photo-1606335543042-57c525922933?auto=format&fit=crop&q=80&w=800', span: 'col-span-2 row-span-1', title: 'Crispy Egg Rolls' },
];

const Gallery: React.FC = () => {
  return (
    <section id="gallery" className="py-32 md:py-48 bg-white overflow-hidden relative">
      <div className="container mx-auto px-8 md:px-12">
        <div className="flex flex-col md:flex-row items-end justify-between mb-24 gap-12">
          <div className="max-w-2xl text-center md:text-left">
            <span className="text-vermilion font-bold uppercase tracking-[0.5em] text-[10px] mb-6 block">Our Culinary Canvas</span>
            <h2 className="text-6xl md:text-8xl font-bold text-navy mb-8 tracking-tighter uppercase">Authentic <br /><span className="text-vermilion italic font-serif lowercase font-normal">flavors.</span></h2>
            <p className="text-stone-400 text-xl font-medium">A glimpse into our kitchen where tradition meets fresh ingredients.</p>
          </div>
          <div className="flex gap-4">
            <a href="#menu" className="flex items-center gap-3 bg-vermilion text-white px-10 py-5 rounded-full font-bold uppercase tracking-widest text-[10px] hover:bg-navy transition-all shadow-xl">
              <Utensils size={18} /> Explore Menu
            </a>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-10 auto-rows-[250px] md:auto-rows-[350px]">
          {images.map((img, index) => (
            <div key={index} className={`${img.span} overflow-hidden rounded-[3rem] group relative shadow-xl bg-stone-100`}>
              <img
                src={img.src}
                alt={img.title}
                className="w-full h-full object-cover transition-transform duration-[4s] group-hover:scale-110"
                onError={(e) => {
                  e.currentTarget.src = `https://placehold.co/800x800/0a1128/white?text=${encodeURIComponent(img.title)}`;
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-900/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-700 flex flex-col justify-end p-10">
                <span className="text-[#a5a58d] font-bold text-[10px] uppercase tracking-widest mb-2 flex items-center gap-2">
                  <Heart size={12} fill="currentColor" /> Kitchen Favorite
                </span>
                <h4 className="text-white text-3xl font-bold tracking-tighter uppercase leading-none">{img.title}</h4>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
