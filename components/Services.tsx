
import React from 'react';
import { Utensils, Fish, Zap, Truck, Users, Clock, ArrowRight } from 'lucide-react';

const serviceList = [
  { name: 'Artisan Wok Cooking', desc: 'Experience the authentic "Wok Hei" - the breath of the wok, in every stir-fried dish.', icon: Utensils, color: 'bg-vermilion/10 text-vermilion' },
  { name: 'Fresh Seafood Catch', desc: 'Daily selection of whole fish, crab legs, and shrimp prepared to your preference.', icon: Fish, color: 'bg-blue-100 text-blue-600' },
  { name: 'Express Takeout', desc: 'Order by phone and have your hot, fresh meal ready for pickup in minutes.', icon: Zap, color: 'bg-amber-100 text-amber-600' },
  { name: 'Fast Local Delivery', desc: 'Bringing the flavors of Good Friend directly to your doorstep, fresh and hot.', icon: Truck, color: 'bg-green-100 text-green-600' },
  { name: 'Large Group Orders', desc: 'Customizable family packs and party trays for reunions and celebrations.', icon: Users, color: 'bg-purple-100 text-purple-600' },
  { name: 'Daily Lunch Specials', desc: 'Exquisite lunch combinations served quickly for the busy professional.', icon: Clock, color: 'bg-stone-100 text-navy' },
];

const Services: React.FC = () => {
  return (
    <section id="services" className="py-24 md:py-32 bg-stone-50">
      <div className="container mx-auto px-6 md:px-12">
        <div className="text-center mb-20 md:mb-24">
          <span className="text-vermilion font-bold uppercase tracking-[0.25em] text-[11px] mb-4 block">Our Specialties</span>
          <h2 className="text-5xl md:text-7xl font-serif text-navy mb-8 tracking-tighter italic">Exceptional <span className="not-italic font-normal">Service.</span></h2>
          <p className="text-stone-500 max-w-3xl mx-auto font-light text-lg md:text-xl leading-relaxed">
            From our family-owned kitchen to your table, we provide a range of services designed for quality and convenience.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
          {serviceList.map((service, index) => (
            <div key={index} className="group bg-white p-10 rounded-[3.5rem] shadow-sm hover:shadow-2xl transition-all duration-500 border border-stone-100 hover:border-vermilion/20 flex flex-col items-start">
              <div className={`${service.color} p-6 rounded-[2rem] mb-10 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3 shadow-inner`}>
                <service.icon size={36} />
              </div>
              <h3 className="text-2xl font-serif font-bold text-navy mb-4 uppercase tracking-tight">{service.name}</h3>
              <p className="text-stone-500 text-base leading-relaxed font-light mb-10">
                {service.desc}
              </p>
              <a href="#contact" className="mt-auto text-vermilion font-bold uppercase text-[11px] tracking-widest hover:text-navy transition-colors flex items-center gap-3 group/btn">
                Details <ArrowRight size={16} className="transform transition-transform group-hover/btn:translate-x-1" />
              </a>
            </div>
          ))}
        </div>

        <div className="mt-24 md:mt-32 p-1 bg-gradient-to-r from-vermilion to-red-400 rounded-[4rem] shadow-2xl overflow-hidden">
          <div className="bg-navy p-12 md:p-20 rounded-[3.8rem] flex flex-col lg:flex-row items-center justify-between gap-12 text-center lg:text-left">
            <div className="max-w-2xl">
              <h3 className="text-4xl md:text-5xl font-serif text-white mb-6 italic uppercase tracking-tight">Need <span className="not-italic font-normal">Catering?</span></h3>
              <p className="text-stone-300 text-lg md:text-xl font-light opacity-80 leading-relaxed">Make your next event legendary with the authentic flavors of Good Friend. We handle groups of any size.</p>
            </div>
            <a href="tel:2058330088" className="bg-white text-navy px-12 py-6 rounded-[2rem] font-bold uppercase tracking-widest text-sm hover:bg-vermilion hover:text-white transition-all shadow-xl active:scale-95 whitespace-nowrap">
              Order Catering
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
