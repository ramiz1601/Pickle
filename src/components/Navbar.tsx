import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { PageRoute } from '../data/brandData';

interface NavbarProps {
  currentPage: PageRoute;
  activeScene: number;
  onNavigate: (page: PageRoute) => void;
}

const NAV_ITEMS: { id: PageRoute; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'products', label: 'Products' },
  { id: 'about', label: 'About' },
  { id: 'reviews', label: 'Reviews' },
  { id: 'contact', label: 'Contact' },
];

export const Navbar: React.FC<NavbarProps> = ({
  currentPage,
  activeScene,
  onNavigate,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Dark canvas applies on Home Scene 1 (Mountain Hero) and Scene 4 (Traditional Kitchen)
  const isDarkSurface =
    currentPage === 'home' && (activeScene === 0 || activeScene === 3);

  const handleLinkClick = (page: PageRoute) => {
    setMobileMenuOpen(false);
    onNavigate(page);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-500 ${
        isDarkSurface
          ? 'bg-gradient-to-b from-black/55 via-black/25 to-transparent text-[#FAF5EB]'
          : 'bg-[#FAF5EB]/90 backdrop-blur-md border-b border-[#E5D4B7]/70 text-[#1E130C]'
      }`}
    >
      {/* 3-Zone Top Bar Contract: [Brand Wordmark] — [5 Single-Line Nav Links] — [1 Primary Action] */}
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 sm:h-20 flex items-center justify-between gap-8">
        {/* Zone 1: Single clean wordmark */}
        <button
          type="button"
          onClick={() => handleLinkClick('home')}
          className={`font-serif text-lg sm:text-xl font-bold tracking-[0.08em] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 rounded-sm ${
            isDarkSurface
              ? 'text-[#FAF5EB] focus-visible:ring-[#FACC15]'
              : 'text-[#163B2A] focus-visible:ring-[#163B2A]'
          }`}
        >
          NEW NOGHOR
        </button>

        {/* Zone 2: Horizontal Navigation Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-7 lg:gap-9 text-sm font-medium"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = currentPage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleLinkClick(item.id)}
                className={`relative py-1.5 whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 rounded-sm ${
                  isDarkSurface
                    ? isActive
                      ? 'text-[#FACC15] focus-visible:ring-[#FACC15]'
                      : 'text-[#FAF5EB]/85 hover:text-[#FAF5EB] focus-visible:ring-[#FACC15]'
                    : isActive
                    ? 'text-[#163B2A] font-semibold focus-visible:ring-[#163B2A]'
                    : 'text-[#593E2B] hover:text-[#163B2A] focus-visible:ring-[#163B2A]'
                }`}
              >
                {item.label}
                <span
                  className={`absolute left-0 right-0 -bottom-0.5 h-[1.5px] transition-transform duration-300 origin-left ${
                    isDarkSurface ? 'bg-[#FACC15]' : 'bg-[#163B2A]'
                  } ${isActive ? 'scale-x-100' : 'scale-x-0'}`}
                />
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleLinkClick('products')}
            className={`hidden sm:inline-flex items-center justify-center px-4 py-2 text-xs sm:text-sm font-medium rounded-lg whitespace-nowrap shrink-0 cursor-pointer transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 ${
              isDarkSurface
                ? 'bg-[#FACC15] text-[#1E130C] hover:bg-[#FDE047] focus-visible:ring-[#FACC15]'
                : 'bg-[#163B2A] text-[#FAF5EB] hover:bg-[#1D4D36] focus-visible:ring-[#163B2A]'
            }`}
          >
            Order Pickles
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className={`md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg cursor-pointer transition-colors ${
              isDarkSurface
                ? 'text-[#FAF5EB] hover:bg-white/10'
                : 'text-[#163B2A] hover:bg-[#163B2A]/10'
            }`}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#FAF5EB] text-[#1E130C] border-b border-[#E5D4B7] shadow-lg px-5 py-4">
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleLinkClick(item.id)}
                  className={`w-full text-left px-3 py-3 rounded-lg text-base font-medium transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#163B2A] text-[#FAF5EB]'
                      : 'text-[#2C1D13] hover:bg-[#F2E7D3]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => handleLinkClick('products')}
              className="mt-2 w-full py-3 px-4 rounded-lg bg-[#D97724] text-white font-medium text-sm text-center cursor-pointer hover:bg-[#BA5F18] transition-colors"
            >
              Order Pickles
            </button>
          </nav>
        </div>
      )}
    </header>
  );
};
