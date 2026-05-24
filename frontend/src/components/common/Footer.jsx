import React from 'react';
import { Facebook, Twitter, Instagram, MapPin, Phone, Mail, ChevronRight, Heart, Globe } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white pt-16 md:pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 md:gap-x-16 lg:gap-12 mb-16">
          
          {/* Brand Identity */}
          <div className="space-y-6 flex flex-col items-center sm:items-start text-center sm:text-left">
            <h2 className="text-4xl md:text-5xl font-black tracking-tight text-white">FooDeX</h2>
            <p className="text-gray-400 font-medium leading-relaxed max-w-xs">
              We deliver the taste of your favorite local restaurants directly to your doorstep. Quality, speed, and happiness in every bite.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center hover:bg-orange-500 hover:text-white transition-all transform hover:-translate-y-1 shadow-lg">
                <Facebook size={20} />
              </a>
              <a href="#" className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center hover:bg-orange-500 hover:text-white transition-all transform hover:-translate-y-1 shadow-lg">
                <Twitter size={20} />
              </a>
              <a href="#" className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center hover:bg-orange-500 hover:text-white transition-all transform hover:-translate-y-1 shadow-lg">
                <Instagram size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-6 text-center sm:text-left">
            <h3 className="font-black uppercase tracking-widest text-[11px] text-orange-500 bg-orange-500/10 px-3 py-1 rounded-full w-fit mx-auto sm:mx-0">Fast Navigation</h3>
            <ul className="space-y-4">
              {['Home', 'Popular Shops', 'Cuisines', 'Terms of Service', 'Privacy Policy'].map(item => (
                <li key={item}>
                  <a href="#" className="text-gray-400 hover:text-white transition-all flex items-center justify-center sm:justify-start gap-2 group font-medium">
                    <ChevronRight size={14} className="text-gray-600 group-hover:text-orange-500 group-hover:translate-x-1 transition-all" />
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Partner with us */}
          <div className="space-y-6 text-center sm:text-left">
            <h3 className="font-black uppercase tracking-widest text-[11px] text-orange-500 bg-orange-500/10 px-3 py-1 rounded-full w-fit mx-auto sm:mx-0">Work with us</h3>
            <ul className="space-y-4">
              {['Become a Partner Shop', 'Join as Delivery Hero', 'Affiliate Program', 'Careers', 'Brand Assets'].map(item => (
                <li key={item}>
                  <a href="#" className="text-gray-400 hover:text-white transition-all flex items-center justify-center sm:justify-start gap-2 group font-medium">
                    <ChevronRight size={14} className="text-gray-600 group-hover:text-orange-500 group-hover:translate-x-1 transition-all" />
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div className="space-y-6 text-center sm:text-left">
            <h3 className="font-black uppercase tracking-widest text-[11px] text-orange-500 bg-orange-500/10 px-3 py-1 rounded-full w-fit mx-auto sm:mx-0">Contact Hub</h3>
            <ul className="space-y-6">
              <li className="flex flex-col sm:flex-row items-center sm:items-start gap-4 group">
                <div className="p-3 rounded-2xl bg-white/5 text-orange-500 group-hover:bg-orange-500 group-hover:text-white transition-all shadow-md">
                  <MapPin size={22} />
                </div>
                <span className="text-gray-400 text-sm font-semibold max-w-[180px]">123 Foodie Avenue, Culinary Square, NY 10001</span>
              </li>
              <li className="flex flex-col sm:flex-row items-center sm:items-start gap-4 group">
                <div className="p-3 rounded-2xl bg-white/5 text-orange-500 group-hover:bg-orange-500 group-hover:text-white transition-all shadow-md">
                  <Phone size={22} />
                </div>
                <span className="text-gray-400 text-sm font-semibold">+1 (234) 567-890</span>
              </li>
              <li className="flex flex-col sm:flex-row items-center sm:items-start gap-4 group">
                <div className="p-3 rounded-2xl bg-white/5 text-orange-500 group-hover:bg-orange-500 group-hover:text-white transition-all shadow-md">
                  <Mail size={22} />
                </div>
                <span className="text-gray-400 text-sm font-semibold">support@foodex.com</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Global Footer Bottom */}
        <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8 md:gap-6">
          <p className="text-gray-500 text-sm font-bold tracking-wide">
            © {new Date().getFullYear()} <span className="text-white">FooDeX</span>. All rights reserved.
          </p>
          <div className="flex items-center gap-2 text-gray-500 text-sm font-bold uppercase tracking-widest">
            Built with <Heart size={14} className="text-red-500 animate-pulse" /> by 
            <span className="text-white hover:text-orange-500 transition-colors cursor-pointer">FooDeX Team</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
