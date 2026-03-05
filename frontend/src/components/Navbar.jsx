import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Projects', path: '/projects' },
    { name: 'Contact', path: '#contact' },
  ];

  const isActive = (path) => location.pathname === path;

  // Handle the special case for "Contact" (Scroll to #contact)
  const handleContactClick = (e, path) => {
    if (path.startsWith('#')) {
      e.preventDefault();
      if (location.pathname !== '/') {
        // If we aren't on home, go home first then scroll
        navigate('/');
        setTimeout(() => {
          document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      } else {
        // Just scroll
        document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
      }
      setIsOpen(false);
    }
  };

  return (
    <nav className="fixed w-full top-0 z-50 bg-slate-900/80 backdrop-blur-md border-b border-indigo-500/20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link to="/" className="text-2xl font-bold bg-gradient-to-r from-indigo-500 to-pink-500 bg-clip-text text-transparent">
            MK
          </Link>

          {/* Desktop Navigation - RE-ADDED THE LOOP HERE */}
          <div className="hidden md:flex gap-8">
            {navLinks.map((link) => (
              link.path.startsWith('#') ? (
                <a
                  key={link.name}
                  href={link.path}
                  onClick={(e) => handleContactClick(e, link.path)}
                  className="text-gray-300 hover:text-indigo-400 font-medium transition-colors cursor-pointer"
                >
                  {link.name}
                </a>
              ) : (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`font-medium transition-colors ${
                    isActive(link.path) ? 'text-indigo-400' : 'text-gray-300 hover:text-indigo-400'
                  }`}
                >
                  {link.name}
                </Link>
              )
            ))}
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden text-gray-300 p-2"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden pb-4 space-y-2">
            {navLinks.map((link) => (
              link.path.startsWith("#") ? (
                <a
                  key={link.name}
                  href={link.path}
                  onClick={(e) => handleContactClick(e, link.path)}
                  className="block px-4 py-2 rounded-lg hover:bg-indigo-500/10 text-gray-300 hover:text-indigo-500 font-medium transition-colors"
                >
                  {link.name}
                </a>
              ) : (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`block px-4 py-2 rounded-lg hover:bg-indigo-500/10 font-medium transition-colors ${
                    isActive(link.path) ? 'text-indigo-400' : 'text-gray-300'
                  }`}
                  onClick={() => setIsOpen(false)}
                >
                  {link.name}
                </Link>
              )
            ))}
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;