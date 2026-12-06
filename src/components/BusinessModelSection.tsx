import { useState } from 'react';
import { Check, Minus, MessageCircle } from 'lucide-react';
import { siteConfig, buildWhatsAppUrl } from '../config/siteConfig';

export function BusinessModelSection() {
  const [selectedModel, setSelectedModel] = useState<'fba' | 'conventional'>('fba');

  return (
    <section id="kelebihan" className="bg-white py-20 lg:py-28 border-b border-[#111111]/10">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold text-[#A67E30] tracking-wide mb-3">
            Kelebihan Struktur Perniagaan
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-[#111111] text-balance leading-[1.2]">
            {siteConfig.businessModel.title}
          </h2>
          <p className="mt-5 text-base text-[#111111]/75 leading-relaxed">
            {siteConfig.businessModel.subtitle}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left 7 Advantages */}
          <div className="lg:col-span-7 divide-y divide-[#111111]/10 border-t border-b border-[#111111]/10">
            {siteConfig.businessModel.advantages.map((adv) => (
              <div key={adv.number} className="py-5 flex gap-5 items-start">
                <span className="font-serif text-base font-semibold text-[#A67E30] tabular-nums shrink-0 pt-0.5">
                  {adv.number}
                </span>
                <div>
                  <h3 className="text-base font-semibold text-[#111111]">{adv.title}</h3>
                  <p className="mt-1 text-sm text-[#111111]/75 leading-relaxed">{adv.detail}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Right Interactive Comparison Card */}
          <div className="lg:col-span-5 bg-[#F5F5F5] rounded-xl p-6 sm:p-8 border border-[#111111]/10">
            <h3 className="font-serif text-xl font-semibold text-[#111111]">
              Bandingkan Cara Bermula
            </h3>
            <p className="mt-2 text-sm text-[#111111]/70">
              Pilih pendekatan di bawah untuk melihat perbezaan beban permulaan bagi golongan bekerja.
            </p>

            {/* Segmented Filter Control */}
            <div
              role="tablist"
              aria-label="Perbandingan model perniagaan"
              className="mt-5 grid grid-cols-2 gap-1 p-1 bg-white rounded-lg border border-[#111111]/10"
            >
              <button
                type="button"
                role="tab"
                aria-selected={selectedModel === 'fba'}
                onClick={() => setSelectedModel('fba')}
                className={`px-3 py-2.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                  selectedModel === 'fba'
                    ? 'bg-[#111111] text-white'
                    : 'text-[#111111]/70 hover:text-[#111111]'
                }`}
              >
                Model FBA &amp; Amway
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={selectedModel === 'conventional'}
                onClick={() => setSelectedModel('conventional')}
                className={`px-3 py-2.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                  selectedModel === 'conventional'
                    ? 'bg-[#111111] text-white'
                    : 'text-[#111111]/70 hover:text-[#111111]'
                }`}
              >
                Bisnes Konvensional
              </button>
            </div>

            <ul className="mt-6 space-y-4">
              {(selectedModel === 'fba'
                ? siteConfig.businessModel.comparison.fbaModel
                : siteConfig.businessModel.comparison.conventional
              ).map((point, index) => (
                <li key={index} className="flex items-start gap-3 text-sm text-[#111111]/85 leading-relaxed">
                  {selectedModel === 'fba' ? (
                    <Check className="w-4 h-4 text-[#A67E30] shrink-0 mt-1" aria-hidden="true" />
                  ) : (
                    <Minus className="w-4 h-4 text-[#111111]/45 shrink-0 mt-1" aria-hidden="true" />
                  )}
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 pt-6 border-t border-[#111111]/10">
              <p className="text-xs text-[#111111]/65 mb-4">
                Ingin dengar penerangan ringkas mengikut kesesuaian masa anda?
              </p>
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-semibold text-[#111111] bg-[#C69B46] rounded-md hover:bg-[#d5aa54] transition-colors whitespace-nowrap min-h-[44px]"
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Tanya Dr. Baihaqi di WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
