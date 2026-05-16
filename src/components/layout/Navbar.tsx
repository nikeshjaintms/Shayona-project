import { Link, useLocation } from 'react-router-dom';

export default function Navbar() {
  const location = useLocation();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About us', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'products', path: '/products' },
    { name: 'Contact us', path: '/contact' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 bg-white z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo Placeholder - REPLACE THIS with an <img> tag if you have a logo image */}
          <Link to="/" className="flex items-center space-x-2">
            <div className="relative flex items-center">
              <div className="text-3xl font-bold bg-gradient-to-r from-blue-500 to-green-400 bg-clip-text text-transparent italic pr-1">Shayona</div>
              <div className="flex flex-col text-[10px] tracking-widest text-[#0b1f3c] leading-tight font-bold ml-1 pt-2">
                <span>GLASS</span>
                <span>DECOR</span>
              </div>
              <div className="absolute -left-3 top-0 w-8 h-8 opacity-20 rounded-full bg-blue-400"></div>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex flex-1 justify-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`text-sm font-medium transition-colors hover:text-blue-500 capitalize ${
                  location.pathname === link.path ? 'text-blue-500 font-semibold' : 'text-gray-600'
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* CTA */}
          <div className="hidden md:flex">
            <Link
              to="/quote"
              className="bg-[#3498db] text-white px-6 py-2 rounded-md font-medium text-sm hover:bg-[#2980b9] transition-colors shadow-md"
            >
              Get a Quote
            </Link>
          </div>

          {/* Mobile menu button placeholder */}
          <div className="md:hidden flex items-center">
            <button className="text-gray-600 hover:text-gray-900 focus:outline-none">
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
