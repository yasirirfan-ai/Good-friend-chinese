
import React from 'react';
import { MapPin, Phone, Clock, Mail } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-32 md:py-64 bg-white">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-32">
          <div className="lg:w-1/2">
            <div className="inline-block mb-12">
              <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-vermilion block mb-4">Location</span>
              <div className="w-16 h-px bg-stone-200" />
            </div>

            <h2 className="text-6xl md:text-8xl font-serif italic text-navy leading-none mb-24">Visit the <br /><span className="not-italic font-normal">Kitchen.</span></h2>

            <div className="space-y-20">
              <div className="flex items-start gap-10">
                <div className="w-12 h-12 border border-stone-100 flex items-center justify-center text-vermilion rounded-full shrink-0">
                  <MapPin size={20} />
                </div>
                <div>
                  <h4 className="text-[10px] font-bold uppercase tracking-[0.3em] text-stone-400 mb-4">Find us at</h4>
                  <p className="text-3xl font-serif text-navy italic leading-tight">473 Huffman Rd<br />Birmingham, AL 35215</p>
                </div>
              </div>

              <div className="flex items-start gap-10">
                <div className="w-12 h-12 border border-stone-100 flex items-center justify-center text-vermilion rounded-full shrink-0">
                  <Phone size={20} />
                </div>
                <div>
                  <h4 className="text-[10px] font-bold uppercase tracking-[0.3em] text-stone-400 mb-4">Call us</h4>
                  <a href="tel:2058330088" className="text-3xl font-serif text-navy hover:text-vermilion transition-colors leading-none italic">(205) 833-0088</a>
                </div>
              </div>

              <div className="flex items-start gap-10">
                <div className="w-12 h-12 border border-stone-100 flex items-center justify-center text-vermilion rounded-full shrink-0">
                  <Clock size={20} />
                </div>
                <div className="grid grid-cols-2 gap-x-12 gap-y-6">
                  <div className="col-span-2">
                    <h4 className="text-[10px] font-bold uppercase tracking-[0.3em] text-stone-400 mb-4">Hours of service</h4>
                  </div>
                  {[
                    { day: "Mon - Thu", time: "11:00 AM - 9:30 PM" },
                    { day: "Fri - Sat", time: "11:00 AM - 10:30 PM" },
                    { day: "Sunday", time: "12:00 PM - 9:00 PM" }
                  ].map((item, i) => (
                    <React.Fragment key={i}>
                      <span className="text-[10px] font-bold uppercase tracking-widest text-navy">{item.day}</span>
                      <span className="text-[10px] font-medium text-stone-400 uppercase tracking-widest">{item.time}</span>
                    </React.Fragment>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="lg:w-1/2 relative">
            <div className="h-full min-h-[500px] rounded-2xl overflow-hidden shadow-2xl elegant-border relative group grayscale hover:grayscale-0 transition-all duration-1000">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3326.6875!2d-86.72!3d33.58!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x88891122fb20113f%3A0x6b4af06c9a927a3a!2s473%20Huffman%20Rd%2C%20Birmingham%2C%20AL%2035215!5e0!3m2!1sen!2sus!4v1716543210987!5m2!1sen!2sus"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                title="Good Friend Location"
                className="w-full h-full"
              ></iframe>
              <div className="absolute inset-0 pointer-events-none border-[24px] border-white/10" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
