import { Facebook, Linkedin, Twitter, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#0b1426] text-gray-300 pt-16 pb-8 text-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          
          {/* Logo & Social */}
          <div className="space-y-6">
            <div className="flex items-center">
              <div className="text-3xl font-bold bg-gradient-to-r from-blue-500 to-green-400 bg-clip-text text-transparent italic pr-1">Shayona</div>
              <div className="flex flex-col text-[10px] tracking-widest text-white leading-tight font-bold ml-1 pt-2">
                <span>GLASS</span>
                <span>DECOR</span>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-xs tracking-wider uppercase">Social:</span>
              <div className="flex space-x-3">
                <a href="#" className="bg-white text-[#0b1426] p-1.5 rounded-full hover:bg-blue-400 transition-colors"><Facebook size={16} /></a>
                <a href="#" className="bg-white text-[#0b1426] p-1.5 rounded-full hover:bg-blue-400 transition-colors"><Linkedin size={16} /></a>
                <a href="#" className="bg-white text-[#0b1426] p-1.5 rounded-full hover:bg-blue-400 transition-colors"><Twitter size={16} /></a>
              </div>
            </div>
          </div>

          {/* Company Links */}
          <div className="space-y-4">
            <h4 className="text-white font-semibold text-base mb-4 tracking-wide">Company</h4>
            <ul className="space-y-3">
              <li><a href="#" className="hover:text-blue-400 transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Industries</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Contact Us</a></li>
            </ul>
          </div>

          {/* Services Links */}
          <div className="space-y-4">
            <h4 className="text-white font-semibold text-base mb-4 tracking-wide">Services</h4>
            <ul className="space-y-3">
              <li><a href="#" className="hover:text-blue-400 transition-colors">Glass Coating</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Screen Printing</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Hot Stamp Printing</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Decal Application</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h4 className="text-white font-semibold text-base mb-4 tracking-wide">Contact</h4>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3">
                <Mail size={18} className="mt-0.5 text-blue-400" />
                <a href="mailto:info@shayonaglass.com" className="hover:text-white transition-colors">info@shayonaglass.com</a>
              </li>
              <li className="flex items-start space-x-3">
                <Phone size={18} className="mt-0.5 text-blue-400" />
                <span>+91 98765 43210</span>
              </li>
              <li className="flex items-start space-x-3">
                <MapPin size={18} className="mt-0.5 text-blue-400" />
                <span>Gujarat, India</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Copyright */}
        <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500">
          <p>copyright© 2026. All Rights Reserved</p>
        </div>
      </div>
    </footer>
  );
}
