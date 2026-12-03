import React, { useState } from 'react';
import {
  Check,
  CheckCircle2,
  Copy,
  Globe,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { CONTACT_DETAILS, PageRoute } from '../data/brandData';
import { SiteFooter } from '../components/SiteFooter';

interface ContactPageProps {
  onNavigate: (page: PageRoute) => void;
}

export const ContactPage: React.FC<ContactPageProps> = ({ onNavigate }) => {
  const [copiedField, setCopiedField] = useState<'whatsapp' | 'phone' | null>(null);
  const [socialNotice, setSocialNotice] = useState<string | null>(null);

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [formSuccess, setFormSuccess] = useState<string | null>(null);

  const handleCopy = async (field: 'whatsapp' | 'phone', value: string) => {
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      // Fallback still sets visual confirmation
    }
    setCopiedField(field);
    window.setTimeout(() => setCopiedField(null), 2200);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !message.trim()) {
      setFormError('Please fill in your name, contact number, and inquiry message.');
      return;
    }
    setFormError(null);
    setFormSuccess(
      `Thank you, ${name.trim()}. Your inquiry has been drafted cleanly. Once live contact channels are connected, messages will route directly to New Noghor in Chitral.`
    );
    setName('');
    setPhone('');
    setMessage('');
  };

  return (
    <div className="min-h-screen bg-[#FAF5EB] text-[#1E130C] pt-20">
      <section className="max-w-7xl mx-auto px-5 sm:px-8 pt-10 sm:pt-14 pb-8 border-b border-[#E5D4B7]">
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#593E2B]">
          Reach Our Kitchen
        </p>
        <h1
          className="mt-2 font-serif font-semibold text-[#163B2A] tracking-tight"
          style={{ fontSize: 'clamp(2.2rem, 4vw, 3.5rem)' }}
        >
          Contact New Noghor
        </h1>
        <p className="mt-3 text-sm sm:text-base text-[#3E2A1C] max-w-2xl leading-relaxed">
          For homemade pickle orders, seasonal availability, or general questions from
          our kitchen in Chitral, reach us through the contact channels below.
        </p>
      </section>

      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left Column: Contact Channels */}
          <div className="lg:col-span-5 space-y-5">
            {/* Location */}
            <div className="bg-[#FCF9F2] border border-[#E5D4B7] rounded-xl p-6">
              <div className="flex items-start gap-3.5">
                <MapPin className="w-5 h-5 text-[#163B2A] shrink-0 mt-0.5" />
                <div>
                  <h2 className="font-serif text-lg font-semibold text-[#163B2A]">
                    Location
                  </h2>
                  <p className="mt-1 text-base font-medium text-[#1E130C]">
                    {CONTACT_DETAILS.location}
                  </p>
                  <p className="mt-1 text-xs text-[#593E2B]">
                    Prepared in our family kitchen using home-garden produce.
                  </p>
                </div>
              </div>
            </div>

            {/* WhatsApp Placeholder */}
            <div className="bg-[#FCF9F2] border border-[#E5D4B7] rounded-xl p-6">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3.5">
                  <MessageCircle className="w-5 h-5 text-[#163B2A] shrink-0 mt-0.5" />
                  <div>
                    <h2 className="font-serif text-lg font-semibold text-[#163B2A]">
                      WhatsApp Orders
                    </h2>
                    <p className="mt-1 text-sm font-medium text-[#1E130C] tabular-nums">
                      {CONTACT_DETAILS.whatsappPlaceholder}
                    </p>
                    <p className="mt-1 text-xs text-[#593E2B]">
                      {CONTACT_DETAILS.whatsappNote}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    handleCopy('whatsapp', CONTACT_DETAILS.whatsappPlaceholder)
                  }
                  aria-label="Copy WhatsApp placeholder"
                  className="px-3 py-1.5 rounded-lg border border-[#E5D4B7] text-xs font-medium text-[#2C1D13] hover:bg-[#F2E7D3] inline-flex items-center gap-1.5 shrink-0 cursor-pointer"
                >
                  {copiedField === 'whatsapp' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#163B2A]" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Phone Number Placeholder */}
            <div className="bg-[#FCF9F2] border border-[#E5D4B7] rounded-xl p-6">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3.5">
                  <Phone className="w-5 h-5 text-[#163B2A] shrink-0 mt-0.5" />
                  <div>
                    <h2 className="font-serif text-lg font-semibold text-[#163B2A]">
                      Phone Number
                    </h2>
                    <p className="mt-1 text-sm font-medium text-[#1E130C] tabular-nums">
                      {CONTACT_DETAILS.phonePlaceholder}
                    </p>
                    <p className="mt-1 text-xs text-[#593E2B]">
                      Replace with active telephone contact when published.
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy('phone', CONTACT_DETAILS.phonePlaceholder)}
                  aria-label="Copy phone number placeholder"
                  className="px-3 py-1.5 rounded-lg border border-[#E5D4B7] text-xs font-medium text-[#2C1D13] hover:bg-[#F2E7D3] inline-flex items-center gap-1.5 shrink-0 cursor-pointer"
                >
                  {copiedField === 'phone' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#163B2A]" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Social Media Links */}
            <div className="bg-[#FCF9F2] border border-[#E5D4B7] rounded-xl p-6">
              <div className="flex items-start gap-3.5">
                <Globe className="w-5 h-5 text-[#163B2A] shrink-0 mt-0.5" />
                <div className="flex-1">
                  <h2 className="font-serif text-lg font-semibold text-[#163B2A]">
                    Social Media
                  </h2>
                  <div className="mt-3 flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={() =>
                        setSocialNotice(
                          `Instagram profile placeholder: ${CONTACT_DETAILS.instagramPlaceholder}`
                        )
                      }
                      className="px-4 py-2 rounded-lg border border-[#163B2A] text-xs font-medium text-[#163B2A] hover:bg-[#163B2A]/5 transition-colors cursor-pointer"
                    >
                      Instagram
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setSocialNotice(
                          `Facebook page placeholder: ${CONTACT_DETAILS.facebookPlaceholder}`
                        )
                      }
                      className="px-4 py-2 rounded-lg border border-[#163B2A] text-xs font-medium text-[#163B2A] hover:bg-[#163B2A]/5 transition-colors cursor-pointer"
                    >
                      Facebook
                    </button>
                  </div>
                  {socialNotice && (
                    <p className="mt-3 text-xs text-[#593E2B]">{socialNotice}</p>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Direct Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="bg-[#EFE4CE] border border-[#E5D4B7] rounded-2xl p-6 sm:p-10 h-full">
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#163B2A]">
                Send an Inquiry
              </h2>
              <p className="mt-2 text-sm text-[#3E2A1C]">
                Ask about current batches, jar sizes, or delivery from Chitral.
              </p>

              <form onSubmit={handleSubmit} className="mt-6 space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-medium uppercase tracking-[0.08em] text-[#2C1D13] mb-1.5"
                    >
                      Full Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your full name"
                      className="w-full px-3.5 py-2.5 rounded-lg bg-[#FCF9F2] border border-[#D4BFA0] text-sm text-[#1E130C] focus:outline-none focus:ring-2 focus:ring-[#163B2A]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-xs font-medium uppercase tracking-[0.08em] text-[#2C1D13] mb-1.5"
                    >
                      Phone / WhatsApp
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="Your phone or WhatsApp number"
                      className="w-full px-3.5 py-2.5 rounded-lg bg-[#FCF9F2] border border-[#D4BFA0] text-sm text-[#1E130C] focus:outline-none focus:ring-2 focus:ring-[#163B2A]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-medium uppercase tracking-[0.08em] text-[#2C1D13] mb-1.5"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Let us know which pickle varieties you are interested in..."
                    className="w-full px-3.5 py-2.5 rounded-lg bg-[#FCF9F2] border border-[#D4BFA0] text-sm text-[#1E130C] focus:outline-none focus:ring-2 focus:ring-[#163B2A]"
                  />
                </div>

                {formError && (
                  <p className="text-xs text-[#991B1B] font-medium">{formError}</p>
                )}

                {formSuccess && (
                  <div className="flex items-start gap-2.5 p-3.5 rounded-lg bg-[#163B2A]/10 border border-[#163B2A]/25 text-xs sm:text-sm text-[#163B2A]">
                    <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>{formSuccess}</span>
                  </div>
                )}

                <button
                  type="submit"
                  className="px-6 py-3 rounded-lg bg-[#163B2A] text-[#FAF5EB] text-sm font-medium hover:bg-[#1D4D36] transition-colors cursor-pointer"
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      <SiteFooter onNavigate={onNavigate} />
    </div>
  );
};
