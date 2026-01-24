import React from 'react';
import { Facebook, Youtube, Instagram, Linkedin, ChevronRight } from 'lucide-react';
import { footerLinks } from './footerData';

const FooterSection = ({ title, links }) => (
  <div className="flex flex-col gap-4">
    <h3 className="text-white text-lg font-bold border-b border-gray-700 pb-2 mb-2">
      {title}
    </h3>
    <ul className="flex flex-col gap-2">
      {links.map((link, index) => (
        <li key={index} className="group">
          <a href={link.href} className="text-gray-400 hover:text-cyan-400 text-sm flex items-center gap-1 transition-colors">
            <ChevronRight size={14} className="text-gray-500 group-hover:text-cyan-400 transition-colors" />
            {link.name}
          </a>
        </li>
      ))}
    </ul>
  </div>
);

const Footer = () => {
  return (
    <footer className="bg-[#0a0e1f] text-white pt-16 pb-8 px-6 md:px-12 lg:px-20 font-sans">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        
        {/* Column 1: Address Info */}
        <div className="flex flex-col gap-6 text-sm">
          <h3 className="text-lg font-bold border-b border-gray-700 pb-2">Address</h3>
          
          <div className="space-y-1">
            <p className="text-gray-300 font-semibold">OCCDesign co. Ltd, Japan</p>
            <p className="text-gray-400">〒226 – 0025</p>
            <p className="text-gray-400">Kanagawa prefecture Yokohama Shi, Midori ku Tokachibacho, 838-4, Ragardo Building</p>
          </div>

          <div className="space-y-1">
            <p className="text-gray-300 font-semibold">OCCD Limited Liability Company, Japan</p>
            <p className="text-gray-400">〒194-0013</p>
            <p className="text-gray-400">Tokyo Prefecture, Machida City Haramachida 4-11-13 838-4, Amano Building 4F</p>
          </div>

          <div className="space-y-1">
            <p className="text-gray-300 font-semibold">OCCD Pvt. Ltd, India</p>
            <p className="text-gray-400">T-4, Gokul Uddhav Apartment, Mangalmurti Square, Trimurti Nagar, Ring Road, Nagpur.</p>
          </div>
        </div>

        {/* Column 2: Useful Links */}
        <FooterSection title="Useful Links" links={footerLinks.usefulLinks} />

        {/* Column 3: Our Courses */}
        <FooterSection title="Our Courses" links={footerLinks.ourCourses} />

        {/* Column 4: Social Networks */}
        <div className="flex flex-col gap-6">
          <h3 className="text-lg font-bold border-b border-gray-700 pb-2">Our Social Networks</h3>
          <p className="text-gray-400 text-sm">Join us on</p>
          <div className="flex gap-3">
            <a href="#" className="w-10 h-10 bg-[#3b5998] flex items-center justify-center rounded hover:scale-110 transition-transform">
              <Facebook size={20} fill="currentColor" />
            </a>
            <a href="#" className="w-10 h-10 bg-[#ff0000] flex items-center justify-center rounded hover:scale-110 transition-transform">
              <Youtube size={20} fill="currentColor" />
            </a>
            <a href="#" className="w-10 h-10 bg-[#e4405f] flex items-center justify-center rounded hover:scale-110 transition-transform">
              <Instagram size={20} />
            </a>
            <a href="#" className="w-10 h-10 bg-[#0077b5] flex items-center justify-center rounded hover:scale-110 transition-transform">
              <Linkedin size={20} fill="currentColor" />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Copyright */}
      <div className="mt-16 pt-8 border-t border-gray-800 text-center text-gray-500 text-xs">
        <p>© 2026 My Japanese Online. All Rights Reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;