import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { siteConfig, type FaqItem } from '../config/siteConfig';

type FilterType = 'semua' | FaqItem['category'];

const filterOptions: { key: FilterType; label: string }[] = [
  { key: 'semua', label: 'Semua Soalan (10)' },
  { key: 'kerjaya', label: 'Kerjaya & Masa' },
  { key: 'modal', label: 'Modal & Sistem' },
  { key: 'bimbingan', label: 'Bimbingan' },
];

export function FaqSection() {
  const [activeFilter, setActiveFilter] = useState<FilterType>('semua');
  const [openId, setOpenId] = useState<string>('faq-1');

  const filteredFaqs =
    activeFilter === 'semua'
      ? siteConfig.faqs
      : siteConfig.faqs.filter((faq) => faq.category === activeFilter);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? '' : id));
  };

  return (
    <section id="faq" className="bg-white py-20 lg:py-28 border-b border-[#111111]/10">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Sticky Header + Interactive Category Filter */}
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <p className="text-xs font-semibold text-[#A67E30] tracking-wide mb-3">
              Soalan Lazim
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-[#111111] text-balance leading-[1.2]">
              Jawapan Jujur Kepada Persoalan Utama Anda.
            </h2>
            <p className="mt-4 text-base text-[#111111]/75 leading-relaxed">
              Kami percaya keputusan yang baik bermula dengan maklumat yang jelas dan telus, tanpa sebarang janji manis yang tidak realistik.
            </p>

            {/* Interactive Category Filter */}
            <div className="mt-7 flex flex-wrap gap-2" role="group" aria-label="Tapis kategori soalan lazim">
              {filterOptions.map((option) => (
                <button
                  key={option.key}
                  type="button"
                  onClick={() => {
                    setActiveFilter(option.key);
                    const nextList =
                      option.key === 'semua'
                        ? siteConfig.faqs
                        : siteConfig.faqs.filter((item) => item.category === option.key);
                    if (nextList.length > 0 && !nextList.some((i) => i.id === openId)) {
                      setOpenId(nextList[0].id);
                    }
                  }}
                  className={`px-3.5 py-2 text-xs font-semibold rounded-md border transition-colors whitespace-nowrap min-h-[40px] ${
                    activeFilter === option.key
                      ? 'bg-[#111111] text-white border-[#111111]'
                      : 'bg-[#F5F5F5] text-[#111111]/75 border-[#111111]/10 hover:text-[#111111]'
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>

          {/* Right Accordion List */}
          <div className="lg:col-span-7 divide-y divide-[#111111]/10 border-t border-b border-[#111111]/10">
            {filteredFaqs.map((faq) => {
              const isOpen = openId === faq.id;
              return (
                <div key={faq.id} className="py-1">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`${faq.id}-panel`}
                    id={`${faq.id}-button`}
                    onClick={() => toggleItem(faq.id)}
                    className="w-full py-5 flex items-center justify-between gap-4 text-left group min-h-[48px]"
                  >
                    <div>
                      <span className="block text-xs text-[#A67E30] font-medium mb-1">
                        {faq.categoryLabel}
                      </span>
                      <span className="text-base sm:text-lg font-semibold text-[#111111] group-hover:text-[#A67E30] transition-colors">
                        {faq.question}
                      </span>
                    </div>
                    <ChevronDown
                      className={`w-5 h-5 text-[#111111]/60 shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#111111]' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  {isOpen && (
                    <div
                      id={`${faq.id}-panel`}
                      role="region"
                      aria-labelledby={`${faq.id}-button`}
                      className="pb-6 pr-8 text-sm sm:text-base text-[#111111]/75 leading-relaxed"
                    >
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
