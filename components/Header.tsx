
import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, ShoppingCart } from 'lucide-react';

interface HeaderProps {
  activeSection: string;
}

const Header: React.FC<HeaderProps> = ({ activeSection }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home', id: 'home' },
    { name: 'Menu', href: '#menu', id: 'menu' },
    { name: 'Seafood', href: '#seafood', id: 'seafood' },
    { name: 'Gallery', href: '#gallery', id: 'gallery' },
    { name: 'Contact', href: '#contact', id: 'contact' },
  ];

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 bg-white/95 backdrop-blur-md shadow-md border-b border-stone-100 py-4`}>
      <div className="container mx-auto px-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 border border-navy/20 flex items-center justify-center rounded-full">
              <span className="text-xl font-serif text-vermilion">友</span>
            </div>
            <div className="flex flex-col">
              <h1 className="text-xl lg:text-2xl font-serif font-bold tracking-widest text-navy leading-none">GOOD FRIEND</h1>
              <span className="text-[9px] font-medium tracking-[0.4em] uppercase text-stone-400 mt-1">Deli & Seafood</span>
            </div>
          </div>

          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={link.href}
                className={`text-[10px] font-bold uppercase tracking-widest transition-colors hover:text-vermilion ${activeSection === link.id ? 'text-vermilion' : 'text-navy/60'}`}
              >
                {link.name}
              </a>
            ))}
            <a href="tel:2058330088" className="ml-4 p-2 bg-vermilion text-white rounded-full hover:bg-navy transition-all shadow-md">
              <Phone size={18} />
            </a>
          </div>

          <button className="lg:hidden p-2 text-navy" onClick={() => setIsMenuOpen(true)}>
            <Menu size={24} />
          </button>
        </div>
      </div>

      {/* Fullscreen Mobile Overlay */}
      <div className={`fixed inset-0 bg-white z-[60] transition-transform duration-700 flex flex-col ${isMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="p-8 flex justify-end">
          <button onClick={() => setIsMenuOpen(false)} className="text-navy p-2">
            <X size={32} strokeWidth={1} />
          </button>
        </div>
        <nav className="flex-1 flex flex-col items-center justify-center gap-12">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={link.href}
              className="text-5xl font-serif italic text-navy hover:text-vermilion transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              {link.name}
            </a>
          ))}
          <div className="mt-12 flex flex-col items-center gap-4">
            <span className="text-[10px] uppercase tracking-[0.4em] text-stone-400">Birmingham, Alabama</span>
            <a href="tel:2058330088" className="text-xl font-serif font-bold">(205) 833-0088</a>
          </div>
        </nav>
      </div>
    </header>
  );
};

export default Header;
