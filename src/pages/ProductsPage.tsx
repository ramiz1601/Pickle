import React, { useState } from 'react';
import { Check, Copy, Eye, MessageCircle, X } from 'lucide-react';
import {
  CONTACT_DETAILS,
  PageRoute,
  PickleProduct,
  PRODUCTS,
} from '../data/brandData';
import { PickleJar } from '../components/PickleJar';
import { SiteFooter } from '../components/SiteFooter';

interface ProductsPageProps {
  onNavigate: (page: PageRoute) => void;
}

type CategoryFilter = 'all' | 'garden-veg' | 'citrus-spice';

export const ProductsPage: React.FC<ProductsPageProps> = ({ onNavigate }) => {
  const [filter, setFilter] = useState<CategoryFilter>('all');
  const [selectedProduct, setSelectedProduct] = useState<PickleProduct | null>(null);
  const [whatsappProduct, setWhatsappProduct] = useState<PickleProduct | null>(null);
  const [copiedMessage, setCopiedMessage] = useState(false);

  const filteredProducts = PRODUCTS.filter((item) => {
    if (filter === 'garden-veg') {
      return item.id === 'garlic' || item.id === 'carrot' || item.id === 'cucumber';
    }
    if (filter === 'citrus-spice') {
      return item.id === 'lemon' || item.id === 'mixveg';
    }
    return true;
  });

  const buildWhatsappInquiryText = (product: PickleProduct) =>
    `Assalam-o-Alaikum New Noghor,\n\nI would like to inquire about ordering your homemade ${product.name} (${product.urduName}). Could you please share the current price and available jar sizes?\n\nThank you.`;

  const handleCopyMessage = async (product: PickleProduct) => {
    try {
      await navigator.clipboard.writeText(buildWhatsappInquiryText(product));
      setCopiedMessage(true);
      window.setTimeout(() => setCopiedMessage(false), 2500);
    } catch {
      setCopiedMessage(true);
      window.setTimeout(() => setCopiedMessage(false), 2500);
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF5EB] text-[#1E130C] pt-20">
      {/* Page Header */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 pt-10 sm:pt-14 pb-8 border-b border-[#E5D4B7]">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#593E2B]">
              New Noghor Collection · Chitral, Pakistan
            </p>
            <h1
              className="mt-2 font-serif font-semibold text-[#163B2A] tracking-tight"
              style={{ fontSize: 'clamp(2.2rem, 4vw, 3.5rem)' }}
            >
              Our Homemade Pickles
            </h1>
            <p className="mt-3 text-sm sm:text-base text-[#3E2A1C] leading-relaxed">
              Five small-batch homemade pickle varieties prepared personally in Chitral
              using produce grown in our home garden.
            </p>
          </div>

          {/* Functional Category Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter pickles by category"
            className="inline-flex flex-wrap sm:flex-nowrap items-center gap-1 p-1 bg-[#EFE4CE] rounded-lg self-start lg:self-auto"
          >
            {[
              { id: 'all' as CategoryFilter, label: 'All Varieties' },
              { id: 'garden-veg' as CategoryFilter, label: 'Single Harvest' },
              { id: 'citrus-spice' as CategoryFilter, label: 'Citrus & Mixed' },
            ].map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(tab.id)}
                  className={`px-3 sm:px-3.5 py-2 min-h-[40px] text-xs sm:text-sm font-medium rounded-md whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                    active
                      ? 'bg-[#163B2A] text-[#FAF5EB] shadow-sm'
                      : 'text-[#3E2A1C] hover:text-[#163B2A]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Product Grid */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-10 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7 lg:gap-8">
          {filteredProducts.map((product) => (
            <article
              key={product.id}
              className="group flex flex-col bg-[#FCF9F2] border border-[#E5D4B7] rounded-xl overflow-hidden transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-[0_16px_36px_rgba(44,29,19,0.08)]"
            >
              {/* Product Photograph Stage */}
              <div className="relative bg-gradient-to-b from-[#F4EBDA] to-[#EAE0CC] pt-7 pb-5 px-6 flex flex-col items-center justify-center border-b border-[#E5D4B7]/70">
                <PickleJar
                  variant={product.id}
                  className="w-40 sm:w-44 transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </div>

              {/* Card Body */}
              <div className="flex-1 p-5 sm:p-6 flex flex-col justify-between gap-5">
                <div>
                  <div className="flex items-baseline justify-between gap-3">
                    <h2 className="font-serif text-xl sm:text-2xl font-semibold text-[#163B2A]">
                      {product.name}
                    </h2>
                    <span
                      className="font-urdu text-lg text-[#593E2B] shrink-0"
                      dir="rtl"
                    >
                      {product.urduName}
                    </span>
                  </div>

                  <p className="mt-2.5 text-sm text-[#3E2A1C] leading-relaxed">
                    {product.shortDescription}
                  </p>

                  {/* Unboxed Placeholder Pricing & Size Lines */}
                  <div className="mt-4 pt-4 border-t border-[#E5D4B7]/70 space-y-1.5 text-xs sm:text-sm text-[#593E2B] tabular-nums">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-medium text-[#2C1D13]">Price</span>
                      <span>Placeholder — To be confirmed</span>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-medium text-[#2C1D13]">Jar Size</span>
                      <span>Placeholder — To be confirmed</span>
                    </div>
                  </div>
                </div>

                {/* Card Actions */}
                <div className="grid grid-cols-2 gap-2.5 sm:gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setSelectedProduct(product)}
                    className="inline-flex items-center justify-center gap-1.5 px-3 sm:px-3.5 py-2.5 min-h-[44px] rounded-lg border border-[#163B2A] text-[#163B2A] text-xs sm:text-sm font-medium whitespace-nowrap hover:bg-[#163B2A]/5 transition-colors cursor-pointer"
                  >
                    <Eye className="w-4 h-4 shrink-0" />
                    <span>View Details</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setCopiedMessage(false);
                      setWhatsappProduct(product);
                    }}
                    className="inline-flex items-center justify-center gap-1.5 px-3 sm:px-3.5 py-2.5 min-h-[44px] rounded-lg bg-[#163B2A] text-[#FAF5EB] text-xs sm:text-sm font-medium whitespace-nowrap hover:bg-[#1D4D36] transition-colors cursor-pointer"
                  >
                    <MessageCircle className="w-4 h-4 shrink-0" />
                    <span>WhatsApp Order</span>
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Product Detail Modal */}
      {selectedProduct && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="pdp-modal-title"
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div className="relative bg-[#FCF9F2] border border-[#E5D4B7] rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl">
            <button
              type="button"
              onClick={() => setSelectedProduct(null)}
              aria-label="Close product details"
              className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-[#FAF5EB] border border-[#E5D4B7] inline-flex items-center justify-center text-[#1E130C] hover:bg-[#EFE4CE] cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="grid grid-cols-1 md:grid-cols-2">
              <div className="bg-[#EFE4CE] p-8 flex flex-col items-center justify-center border-b md:border-b-0 md:border-r border-[#E5D4B7]">
                <PickleJar variant={selectedProduct.id} className="w-48 sm:w-52" />
              </div>

              <div className="p-6 sm:p-8 flex flex-col justify-between gap-6">
                <div>
                  <p className="text-xs uppercase tracking-[0.16em] text-[#593E2B]">
                    New Noghor · Chitral
                  </p>
                  <div className="mt-1 flex items-baseline justify-between gap-3">
                    <h2
                      id="pdp-modal-title"
                      className="font-serif text-2xl sm:text-3xl font-semibold text-[#163B2A]"
                    >
                      {selectedProduct.name}
                    </h2>
                    <span className="font-urdu text-xl text-[#593E2B]" dir="rtl">
                      {selectedProduct.urduName}
                    </span>
                  </div>

                  <p className="mt-4 text-sm sm:text-base text-[#3E2A1C] leading-relaxed">
                    {selectedProduct.shortDescription}
                  </p>

                  {/* Garden Ingredient Reference Thumbnail */}
                  <div className="mt-5 flex items-center gap-3.5 p-3 rounded-xl bg-[#FAF5EB] border border-[#E5D4B7]">
                    <img
                      src={selectedProduct.ingredientImage}
                      alt={selectedProduct.ingredientAlt}
                      referrerPolicy="no-referrer"
                      className="w-14 h-14 rounded-lg object-cover shrink-0"
                    />
                    <div className="text-xs text-[#3E2A1C]">
                      <p className="font-semibold text-[#163B2A]">Home Garden Origin</p>
                      <p className="mt-0.5 text-[#593E2B]">
                        {selectedProduct.originNote}
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 space-y-2.5 text-sm border-t border-[#E5D4B7] pt-4">
                    <div className="flex justify-between gap-4">
                      <span className="text-[#593E2B]">Price</span>
                      <span className="font-medium text-[#1E130C]">
                        Placeholder — To be confirmed
                      </span>
                    </div>
                    <div className="flex justify-between gap-4">
                      <span className="text-[#593E2B]">Available Jar Sizes</span>
                      <span className="font-medium text-[#1E130C]">
                        Placeholder — To be confirmed
                      </span>
                    </div>
                    <div className="flex justify-between gap-4">
                      <span className="text-[#593E2B]">Packaging</span>
                      <span className="font-medium text-[#1E130C]">
                        Clear plastic jar, yellow ribbed cap
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      const prod = selectedProduct;
                      setSelectedProduct(null);
                      setCopiedMessage(false);
                      setWhatsappProduct(prod);
                    }}
                    className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#163B2A] text-[#FAF5EB] text-sm font-medium hover:bg-[#1D4D36] transition-colors cursor-pointer"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>WhatsApp Order</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedProduct(null);
                      onNavigate('contact');
                    }}
                    className="px-5 py-3 rounded-lg border border-[#E5D4B7] text-sm font-medium text-[#2C1D13] hover:bg-[#F2E7D3] transition-colors cursor-pointer"
                  >
                    Contact Page
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* WhatsApp Order Inquiry Modal */}
      {whatsappProduct && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="wa-modal-title"
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div className="relative bg-[#FCF9F2] border border-[#E5D4B7] rounded-2xl max-w-lg w-full p-6 sm:p-8 shadow-2xl">
            <button
              type="button"
              onClick={() => setWhatsappProduct(null)}
              aria-label="Close WhatsApp order window"
              className="absolute top-4 right-4 w-9 h-9 rounded-full bg-[#FAF5EB] border border-[#E5D4B7] inline-flex items-center justify-center text-[#1E130C] hover:bg-[#EFE4CE] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <h2
              id="wa-modal-title"
              className="font-serif text-2xl font-semibold text-[#163B2A]"
            >
              WhatsApp Order Inquiry
            </h2>
            <p className="mt-1.5 text-sm text-[#593E2B]">
              Product selected: <strong className="text-[#1E130C]">{whatsappProduct.name}</strong>
            </p>

            <div className="mt-4 p-4 rounded-xl bg-[#FAF5EB] border border-[#E5D4B7] text-xs sm:text-sm text-[#3E2A1C] whitespace-pre-line leading-relaxed">
              {buildWhatsappInquiryText(whatsappProduct)}
            </div>

            <div className="mt-4 text-xs text-[#593E2B] space-y-1">
              <p className="font-medium text-[#2C1D13]">
                WhatsApp Contact: {CONTACT_DETAILS.whatsappPlaceholder}
              </p>
              <p>{CONTACT_DETAILS.whatsappNote}</p>
            </div>

            <div className="mt-6 flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                onClick={() => handleCopyMessage(whatsappProduct)}
                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#163B2A] text-[#FAF5EB] text-sm font-medium hover:bg-[#1D4D36] transition-colors cursor-pointer"
              >
                {copiedMessage ? (
                  <>
                    <Check className="w-4 h-4 text-[#FACC15]" />
                    <span>Message Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    <span>Copy Order Message</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => {
                  setWhatsappProduct(null);
                  onNavigate('contact');
                }}
                className="px-4 py-2.5 rounded-lg border border-[#E5D4B7] text-sm font-medium text-[#2C1D13] hover:bg-[#F2E7D3] transition-colors cursor-pointer"
              >
                Go to Contact
              </button>
            </div>
          </div>
        </div>
      )}

      <SiteFooter onNavigate={onNavigate} />
    </div>
  );
};
