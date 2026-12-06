import { siteConfig } from '../config/siteConfig';

export function RealitySection() {
  return (
    <section id="realiti" className="bg-white py-20 lg:py-28 border-b border-[#111111]/10">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Sticky Editorial Framing */}
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <p className="text-xs font-semibold text-[#A67E30] tracking-wide mb-3">
              Realiti Kehidupan Hari Ini
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-[#111111] text-balance leading-[1.2]">
              {siteConfig.reality.title}
            </h2>
            <p className="mt-5 text-base text-[#111111]/75 leading-relaxed">
              {siteConfig.reality.intro}
            </p>

            {/* The Big Idea Architectural Callout (no thick left border) */}
            <div className="mt-8 p-6 sm:p-7 rounded-xl bg-[#F5F5F5] border border-[#111111]/10">
              <p className="text-xs font-semibold text-[#A67E30] mb-2">Prinsip Perancangan Kewangan</p>
              <p className="font-serif text-lg sm:text-xl font-semibold text-[#111111] leading-snug text-balance">
                &ldquo;{siteConfig.brand.bigIdea}&rdquo;
              </p>
            </div>
          </div>

          {/* Right 6 Reality Points */}
          <div className="lg:col-span-7 divide-y divide-[#111111]/10 border-t border-b border-[#111111]/10">
            {siteConfig.reality.items.map((item) => (
              <div key={item.number} className="py-6 sm:py-7 flex gap-5 sm:gap-7 items-start">
                <span className="font-serif text-xl sm:text-2xl font-semibold text-[#C69B46] tabular-nums shrink-0 leading-none pt-1">
                  {item.number}
                </span>
                <div>
                  <h3 className="text-lg font-semibold text-[#111111]">{item.title}</h3>
                  <p className="mt-2 text-sm sm:text-base text-[#111111]/75 leading-relaxed max-w-prose">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Closing Reflection */}
        <div className="mt-14 lg:mt-20 pt-10 border-t border-[#111111]/10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <p className="font-serif text-2xl sm:text-3xl font-semibold text-[#111111] text-balance max-w-2xl leading-snug">
            {siteConfig.reality.closingQuestion}
          </p>
          <a
            href="#peluang"
            className="inline-flex items-center justify-center px-6 py-3 text-sm font-semibold text-white bg-[#111111] rounded-md hover:bg-[#2a2a2a] transition-colors whitespace-nowrap shrink-0 min-h-[44px]"
          >
            Lihat Model Bisnes
          </a>
        </div>
      </div>
    </section>
  );
}
