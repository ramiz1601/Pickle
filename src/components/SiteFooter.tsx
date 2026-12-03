import React from 'react';
import { MapPin } from 'lucide-react';
import { CONTACT_DETAILS, PageRoute } from '../data/brandData';

interface SiteFooterProps {
  onNavigate: (page: PageRoute) => void;
}

export const SiteFooter: React.FC<SiteFooterProps> = ({ onNavigate }) => {
  const links: { id: PageRoute; label: string }[] = [
    { id: 'home', label: 'Home' },
    { id: 'products', label: 'Products' },
    { id: 'about', label: 'About' },
    { id: 'reviews', label: 'Reviews' },
    { id: 'contact', label: 'Contact' },
  ];

  return (
    <footer className="bg-[#163B2A] text-[#FAF5EB] border-t border-[#246144]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 pb-10 border-b border-[#FAF5EB]/15">
          <div>
            <span className="font-serif text-xl font-bold tracking-[0.08em] text-[#FAF5EB]">
              NEW NOGHOR
            </span>
            <p className="mt-3 text-sm text-[#FAF5EB]/80 max-w-xs leading-relaxed">
              Homemade pickles prepared personally in Chitral, Pakistan using ingredients
              grown in our own home garden.
            </p>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#FDE68A]">
              Explore
            </h3>
            <ul className="mt-4 flex flex-wrap md:flex-col gap-x-6 gap-y-2.5">
              {links.map((link) => (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(link.id)}
                    className="text-sm text-[#FAF5EB]/85 hover:text-[#FACC15] transition-colors cursor-pointer"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#FDE68A]">
              Origin & Inquiries
            </h3>
            <div className="mt-4 space-y-2.5 text-sm text-[#FAF5EB]/85">
              <p className="inline-flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#FACC15] shrink-0" />
                <span>{CONTACT_DETAILS.location}</span>
              </p>
              <p className="text-xs text-[#FAF5EB]/70">
                WhatsApp: {CONTACT_DETAILS.whatsappPlaceholder}
              </p>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#FAF5EB]/65">
          <p>© {new Date().getFullYear()} New Noghor. Homemade in Chitral, Pakistan.</p>
          <p>Authentic taste. Homemade love.</p>
        </div>
      </div>
    </footer>
  );
};
