import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { navigationItems } from '../data/portfolioData';

interface NavigationProps {
  onNavigate: (sectionId: string) => void;
}

const Navigation: React.FC<NavigationProps> = ({ onNavigate }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleNavigation = (item: string) => {
    onNavigate(item);
    setIsMenuOpen(false);
  };

  return (
    <nav className="fixed top-0 w-full bg-white/85 backdrop-blur-md shadow-sm z-50 border-b border-slate-100">
      <div className="max-w-6xl mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          <h1 className="text-xl font-bold text-slate-800">Willy Kisiang'ani</h1>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex space-x-6">
            {navigationItems.map((item) => (
              <button
                key={item}
                onClick={() => handleNavigation(item)}
                className="text-slate-600 hover:text-indigo-600 transition-colors capitalize focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 rounded-md px-2 py-1"
                aria-label={`Navigate to ${item} section`}
              >
                {item}
              </button>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 rounded-md text-slate-600 hover:text-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
            aria-label="Toggle navigation menu"
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation Menu */}
        {isMenuOpen && (
          <div className="md:hidden mt-4 pb-4 border-t border-slate-200">
            <div className="flex flex-col space-y-2 pt-4">
              {navigationItems.map((item) => (
                <button
                  key={item}
                  onClick={() => handleNavigation(item)}
                  className="text-left text-slate-600 hover:text-indigo-600 transition-colors capitalize py-2 px-2 rounded-md hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
                  aria-label={`Navigate to ${item} section`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;
