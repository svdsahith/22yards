import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { faqItems } from '@/data/extendedContent';

const categories = ['General', 'Projects', 'Investment', 'Partnerships', 'Development', 'Hospitality'];

export default function FAQ() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  const [activeCategory, setActiveCategory] = useState('General');

  const filtered = faqItems.filter((item) => item.category === activeCategory);

  return (
    <section id="faq" className="bg-sand-100 py-16 lg:py-24">
      <div className="mx-auto max-w-4xl px-6 lg:px-10">
        <div className="text-center">
          <div className="reveal-fade">
            <span className="section-kicker text-forest-700">About 22Yards</span>
          </div>
          <div className="mt-4 overflow-hidden">
            <h2 className="section-title reveal-text text-ink-900 text-balance">
              Frequently Asked Questions
            </h2>
          </div>
        </div>

        {/* Category tabs */}
        <div className="reveal mt-10 flex flex-wrap justify-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => {
                setActiveCategory(cat);
                setOpenIdx(null);
              }}
              className={`rounded-full px-4 py-2 text-sm font-medium transition-all duration-300 ${
                activeCategory === cat
                  ? 'bg-forest-700 text-sand-50'
                  : 'bg-white text-ink-600 hover:bg-forest-50 hover:text-forest-700'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Accordion */}
        <div className="mt-8 space-y-3">
          {filtered.map((item, i) => {
            const isOpen = openIdx === i;
            return (
              <div
                key={i}
                className={`overflow-hidden rounded-2xl border transition-all duration-300 ${
                  isOpen ? 'border-forest-200 bg-white shadow-sm' : 'border-ink-100 bg-white/60'
                }`}
              >
                <button
                  onClick={() => setOpenIdx(isOpen ? null : i)}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                >
                  <span className="text-sm font-medium text-ink-900 sm:text-base">{item.question}</span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-forest-600 transition-transform duration-300 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                <div
                  className="grid transition-all duration-300 ease-out"
                  style={{ gridTemplateRows: isOpen ? '1fr' : '0fr' }}
                >
                  <div className="overflow-hidden">
                    <p className="px-6 pb-5 text-sm leading-relaxed text-ink-600">{item.answer}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
