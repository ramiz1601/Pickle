import React from 'react';
import { ArrowRight } from 'lucide-react';
import { BRAND_IMAGES, GARDEN_INGREDIENTS, PageRoute } from '../data/brandData';
import { SiteFooter } from '../components/SiteFooter';

interface AboutPageProps {
  onNavigate: (page: PageRoute) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  return (
    <div className="min-h-screen bg-[#FAF5EB] text-[#1E130C] pt-20">
      {/* Editorial Story Hero */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 pt-10 sm:pt-14 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#593E2B]">
              Our Story · Chitral, Pakistan
            </p>
            <h1
              className="mt-3 font-serif font-semibold text-[#163B2A] leading-[1.12]"
              style={{ fontSize: 'clamp(2.2rem, 4vw, 3.5rem)' }}
            >
              Homemade From Our Garden in Chitral
            </h1>
            <p className="mt-5 text-base text-[#3E2A1C] leading-relaxed">
              New Noghor is a homemade pickle business rooted in Chitral, Pakistan.
              Every jar begins in our own home garden, where ingredients are grown
              and tended before being brought straight into the family kitchen.
            </p>
            <p className="mt-4 text-base text-[#3E2A1C] leading-relaxed">
              The owner personally prepares every batch by hand—selecting, washing,
              cutting, seasoning, and packing each jar with steady attention and
              care. Rather than mass production, New Noghor stays true to the warmth
              and patience of homemade cooking.
            </p>

            <div className="mt-7">
              <button
                type="button"
                onClick={() => onNavigate('products')}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#163B2A] text-[#FAF5EB] text-sm font-medium hover:bg-[#1D4D36] transition-colors cursor-pointer"
              >
                <span>Explore Our Five Pickles</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="h-full min-h-[280px] sm:min-h-[380px] rounded-2xl overflow-hidden border border-[#E5D4B7] shadow-[0_18px_40px_rgba(44,29,19,0.1)]">
              <img
                src={BRAND_IMAGES.chitralHero}
                alt="Chitral valley mountain landscape surrounded by green orchards"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="h-full min-h-[280px] sm:min-h-[380px] rounded-2xl overflow-hidden border border-[#E5D4B7] shadow-[0_18px_40px_rgba(44,29,19,0.1)]">
              <img
                src={BRAND_IMAGES.handHoldingJar}
                alt="Hand holding a freshly prepared jar of New Noghor homemade pickle"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Three Pillars Editorial Band */}
      <section className="bg-[#EFE4CE] border-y border-[#E5D4B7]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-14 sm:py-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
            <div className="pt-4 border-t border-[#8B6448]/35">
              <h2 className="font-serif text-xl sm:text-2xl font-semibold text-[#163B2A]">
                01. Made at Home
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#3E2A1C] leading-relaxed">
                Every jar of New Noghor is prepared personally at home. Small batches
                ensure each vegetable and citrus cut receives careful attention from
                start to finish.
              </p>
            </div>

            <div className="pt-4 border-t border-[#8B6448]/35">
              <h2 className="font-serif text-xl sm:text-2xl font-semibold text-[#163B2A]">
                02. Grown in Our Garden
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#3E2A1C] leading-relaxed">
                Our story starts outside the kitchen door. Garlic, carrots, cucumbers,
                and lemons are grown right in our home garden before being preserved in
                traditional homemade spice blends.
              </p>
            </div>

            <div className="pt-4 border-t border-[#8B6448]/35">
              <h2 className="font-serif text-xl sm:text-2xl font-semibold text-[#163B2A]">
                03. A Taste of Chitral
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#3E2A1C] leading-relaxed">
                Surrounded by the valleys and mountain air of Chitral, our pickles
                carry the warmth, care, and familiar comfort of a home table.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Garden & Ingredient Photography Gallery */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-14 sm:py-18">
        <div className="max-w-2xl">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#593E2B]">
            From Soil to Kitchen
          </p>
          <h2 className="mt-2 font-serif text-2xl sm:text-4xl font-semibold text-[#163B2A]">
            Ingredients Grown With Care
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#3E2A1C]">
            Good flavours begin with honest, home-grown ingredients harvested at the
            right moment for pickling.
          </p>
        </div>

        <div className="mt-9 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {GARDEN_INGREDIENTS.map((item) => (
            <figure
              key={item.id}
              className="bg-[#FCF9F2] border border-[#E5D4B7] rounded-xl overflow-hidden flex flex-col"
            >
              <div className="aspect-square overflow-hidden bg-[#F2E7D3]">
                <img
                  src={item.image}
                  alt={item.alt}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                />
              </div>
              <figcaption className="p-4 flex items-baseline justify-between gap-2">
                <span className="font-serif font-semibold text-base text-[#163B2A]">
                  {item.label}
                </span>
                <span className="font-urdu text-sm text-[#593E2B]" dir="rtl">
                  {item.urduLabel}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <SiteFooter onNavigate={onNavigate} />
    </div>
  );
};
