import React, { useState } from 'react';
import { CheckCircle2, MessageSquareQuote } from 'lucide-react';
import { PageRoute, PRODUCTS, REVIEW_PLACEHOLDERS } from '../data/brandData';
import { SiteFooter } from '../components/SiteFooter';

interface ReviewsPageProps {
  onNavigate: (page: PageRoute) => void;
}

export const ReviewsPage: React.FC<ReviewsPageProps> = ({ onNavigate }) => {
  const [reviewerName, setReviewerName] = useState('');
  const [selectedFlavor, setSelectedFlavor] = useState(PRODUCTS[0].name);
  const [reviewNote, setReviewNote] = useState('');
  const [submittedNotice, setSubmittedNotice] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewerName.trim() || !reviewNote.trim()) {
      setFormError('Please enter both your name and your feedback message.');
      return;
    }
    setFormError(null);
    setSubmittedNotice(
      `Thank you, ${reviewerName.trim()}. Your review note for ${selectedFlavor} has been recorded for preview. Verified reviews will be published once live submission is connected.`
    );
    setReviewerName('');
    setReviewNote('');
  };

  return (
    <div className="min-h-screen bg-[#FAF5EB] text-[#1E130C] pt-20">
      <section className="max-w-7xl mx-auto px-5 sm:px-8 pt-10 sm:pt-14 pb-8 border-b border-[#E5D4B7]">
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#593E2B]">
          Customer Reflections
        </p>
        <h1
          className="mt-2 font-serif font-semibold text-[#163B2A] tracking-tight"
          style={{ fontSize: 'clamp(2.2rem, 4vw, 3.5rem)' }}
        >
          Customer Reviews
        </h1>
        <p className="mt-3 text-sm sm:text-base text-[#3E2A1C] max-w-2xl leading-relaxed">
          We believe in honest, verified feedback rather than fabricated ratings. The
          sections below are clearly marked sample placeholders reserved for real
          customer reviews as they are shared with us.
        </p>
      </section>

      {/* Clearly Marked Sample Placeholder Grid */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-12 sm:py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {REVIEW_PLACEHOLDERS.map((slot) => (
            <article
              key={slot.id}
              className="bg-[#FCF9F2] border border-dashed border-[#CBB592] rounded-xl p-6 sm:p-8 flex flex-col justify-between gap-5"
            >
              <div>
                <div className="flex items-center justify-between gap-3 text-xs text-[#593E2B]">
                  <span className="font-medium uppercase tracking-[0.08em]">
                    {slot.placeholderLabel}
                  </span>
                  <MessageSquareQuote className="w-4 h-4 text-[#8B6448] shrink-0" />
                </div>

                <h2 className="mt-3 font-serif text-xl font-semibold text-[#163B2A]">
                  {slot.slotTitle}
                </h2>

                <p className="mt-3 text-sm sm:text-base text-[#3E2A1C] leading-relaxed">
                  {slot.sampleBody}
                </p>
              </div>

              <div className="pt-4 border-t border-[#E5D4B7]/70 flex items-center justify-between text-xs text-[#593E2B]">
                <span>Variety: {slot.productTag}</span>
                <span>Rating: Pending verified review</span>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Share Feedback Form */}
      <section className="max-w-3xl mx-auto px-5 sm:px-8 pb-16">
        <div className="bg-[#EFE4CE] border border-[#E5D4B7] rounded-2xl p-6 sm:p-10">
          <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#163B2A]">
            Share Your Experience
          </h2>
          <p className="mt-2 text-sm text-[#3E2A1C]">
            Tried New Noghor homemade pickles? Send us your genuine impressions.
          </p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="reviewer-name"
                  className="block text-xs font-medium uppercase tracking-[0.08em] text-[#2C1D13] mb-1.5"
                >
                  Your Name
                </label>
                <input
                  id="reviewer-name"
                  type="text"
                  value={reviewerName}
                  onChange={(e) => setReviewerName(e.target.value)}
                  placeholder="Enter your name"
                  className="w-full px-3.5 py-2.5 rounded-lg bg-[#FCF9F2] border border-[#D4BFA0] text-sm text-[#1E130C] focus:outline-none focus:ring-2 focus:ring-[#163B2A]"
                />
              </div>

              <div>
                <label
                  htmlFor="review-flavor"
                  className="block text-xs font-medium uppercase tracking-[0.08em] text-[#2C1D13] mb-1.5"
                >
                  Pickle Variety
                </label>
                <select
                  id="review-flavor"
                  value={selectedFlavor}
                  onChange={(e) => setSelectedFlavor(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg bg-[#FCF9F2] border border-[#D4BFA0] text-sm text-[#1E130C] focus:outline-none focus:ring-2 focus:ring-[#163B2A]"
                >
                  {PRODUCTS.map((p) => (
                    <option key={p.id} value={p.name}>
                      {p.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label
                htmlFor="review-note"
                className="block text-xs font-medium uppercase tracking-[0.08em] text-[#2C1D13] mb-1.5"
              >
                Your Feedback
              </label>
              <textarea
                id="review-note"
                rows={4}
                value={reviewNote}
                onChange={(e) => setReviewNote(e.target.value)}
                placeholder="Write your honest thoughts about New Noghor..."
                className="w-full px-3.5 py-2.5 rounded-lg bg-[#FCF9F2] border border-[#D4BFA0] text-sm text-[#1E130C] focus:outline-none focus:ring-2 focus:ring-[#163B2A]"
              />
            </div>

            {formError && (
              <p className="text-xs text-[#991B1B] font-medium">{formError}</p>
            )}

            {submittedNotice && (
              <div className="flex items-start gap-2.5 p-3.5 rounded-lg bg-[#163B2A]/10 border border-[#163B2A]/25 text-xs sm:text-sm text-[#163B2A]">
                <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{submittedNotice}</span>
              </div>
            )}

            <button
              type="submit"
              className="px-6 py-3 rounded-lg bg-[#163B2A] text-[#FAF5EB] text-sm font-medium hover:bg-[#1D4D36] transition-colors cursor-pointer"
            >
              Submit Feedback Note
            </button>
          </form>
        </div>
      </section>

      <SiteFooter onNavigate={onNavigate} />
    </div>
  );
};
