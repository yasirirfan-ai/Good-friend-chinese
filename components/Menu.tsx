
import React from 'react';

const menuCategories = [
  {
    title: "Signature Wok",
    items: [
      { name: "General Tso's Chicken", price: "13.95", desc: "Hand-breaded crispy chicken tossed in our signature glazed chili sauce." },
      { name: "Mongolian Beef", price: "15.50", desc: "Tender flank steak seared with scallions and white onions." },
      { name: "Singapore Rice Noodles", price: "14.25", desc: "Vermicelli rice noodles with shrimp, pork, and mild yellow curry." },
      { name: "Honey Walnut Shrimp", price: "16.95", desc: "Lightly battered shrimp with candied walnuts in a creamy honey sauce." }
    ]
  },
  {
    title: "House Specialties",
    items: [
      { name: "Shrimp in Lobster Sauce", price: "16.95", desc: "Fresh jumbo shrimp sautéed with minced pork and savory egg sauce." },
      { name: "Szechuan Pepper Pork", price: "13.50", desc: "Spiced pork strips with bell peppers and traditional Szechuan peppercorns." },
      { name: "Orange Zest Chicken", price: "13.95", desc: "Crispy chicken breast tossed with real orange peel and mild spice." },
      { name: "Buddha's Delight", price: "11.95", desc: "A colorful array of seasonal vegetables sautéed in a clear garlic sauce." }
    ]
  }
];

const Menu: React.FC = () => {
  return (
    <section id="menu" className="py-32 md:py-64 bg-[#f8f6f2]">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center mb-32">
          <div className="mb-12 relative inline-block">
            <div className="absolute inset-0 bg-vermilion/10 rounded-full blur-3xl" />
            <img
              src="https://images.unsplash.com/photo-1525755662778-989d0524087e?auto=format&fit=crop&q=80&w=400"
              alt="Signature Dishes"
              className="w-32 h-32 rounded-full object-cover border-4 border-white shadow-xl relative z-10 mx-auto"
              onError={(e) => {
                e.currentTarget.src = "https://placehold.co/400x400/e63946/white?text=Menu";
              }}
            />
          </div>
          <span className="text-[10px] font-bold uppercase tracking-[0.5em] text-vermilion block mb-4">The Selection</span>
          <h2 className="text-6xl md:text-9xl font-serif font-light text-navy mb-8 italic">Classic <span className="not-italic font-normal">Menu.</span></h2>
          <p className="text-stone-400 font-light text-lg">Every dish prepared to order. Balanced, fresh, and authentically seasoned.</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-24 lg:gap-48 max-w-6xl mx-auto">
          {menuCategories.map((category, idx) => (
            <div key={idx} className="space-y-16">
              <div className="flex items-center gap-6">
                <h3 className="text-4xl font-serif text-navy italic">{category.title}</h3>
                <div className="flex-1 h-px bg-stone-200" />
              </div>

              <div className="space-y-12">
                {category.items.map((item, i) => (
                  <div key={i} className="group cursor-default">
                    <div className="flex justify-between items-baseline mb-4">
                      <h4 className="text-2xl font-serif font-semibold text-navy group-hover:text-vermilion transition-colors">{item.name}</h4>
                      <div className="flex-1 mx-4 border-b border-dotted border-stone-300 group-hover:border-vermilion transition-all" />
                      <span className="text-lg font-serif italic text-stone-400 group-hover:text-navy transition-colors">${item.price}</span>
                    </div>
                    <p className="text-sm text-stone-400 font-light leading-relaxed group-hover:text-stone-600 transition-colors">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Feature Banner */}
        <div className="mt-48 max-w-5xl mx-auto bg-white p-16 lg:p-24 rounded-2xl shadow-xl elegant-border text-center relative overflow-hidden">
          <div className="absolute top-0 right-0 p-8 text-stone-100 font-serif text-[120px] leading-none pointer-events-none select-none">
            友
          </div>
          <div className="relative z-10">
            <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-vermilion block mb-8">Daily Banquet Offer</span>
            <h3 className="text-4xl md:text-6xl font-serif text-navy mb-8 italic">The Good Friend <span className="not-italic font-normal">Sampler.</span></h3>
            <p className="text-stone-400 text-lg mb-12 max-w-2xl mx-auto">Choice of 2 Signature Wok items, 2 Egg Rolls, and Chicken Fried Rice. Served for two or more.</p>
            <a href="tel:2058330088" className="inline-block border-b-2 border-navy text-navy font-bold uppercase text-[10px] tracking-widest pb-2 hover:text-vermilion hover:border-vermilion transition-all">
              Call to Reserve Pickup
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Menu;
