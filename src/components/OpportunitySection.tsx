import { siteConfig } from '../config/siteConfig';
import { ResilientImage } from './ResilientImage';

export function OpportunitySection() {
  return (
    <section id="peluang" className="bg-[#F5F5F5] py-20 lg:py-28 border-b border-[#111111]/10">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Intro + Product Showcase Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch mb-12 lg:mb-16">
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-xs font-semibold text-[#A67E30] tracking-wide mb-3">
              Memperkenalkan Peluang Amway
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-[#111111] text-balance leading-[1.2]">
              {siteConfig.opportunity.title}
            </h2>
            <p className="mt-5 text-base text-[#111111]/80 leading-relaxed max-w-prose">
              {siteConfig.opportunity.intro}
            </p>
            <div className="mt-6 pt-6 border-t border-[#111111]/10 grid grid-cols-2 gap-6">
              <div>
                <p className="text-xs text-[#111111]/60">Kategori Teras</p>
                <p className="mt-1 text-sm font-semibold text-[#111111]">
                  Nutrisi · Kecantikan · Rumah
                </p>
              </div>
              <div>
                <p className="text-xs text-[#111111]/60">Fokus Operasi</p>
                <p className="mt-1 text-sm font-semibold text-[#111111]">
                  Pengguna Setia &amp; Usahawan
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[260px] sm:min-h-[320px] rounded-xl overflow-hidden border border-[#111111]/10 bg-white">
              <ResilientImage
                src={siteConfig.images.productsShowcase}
                alt="Produk kegunaan harian berkualiti termasuk nutrisi, penjagaan diri dan keperluan rumah"
                className="w-full h-full object-cover object-center"
                fallbackTitle="Produk Kegunaan Harian Amway"
              />
            </div>
          </div>
        </div>

        {/* Asymmetric Bento Grid (Dynamic spans instead of identical 3-column clones) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {siteConfig.opportunity.concepts.map((concept) => (
            <div
              key={concept.number}
              className={`p-6 sm:p-7 rounded-xl border flex flex-col justify-between ${
                concept.featured
                  ? 'lg:col-span-2 bg-[#111111] text-white border-[#111111]'
                  : 'bg-white text-[#111111] border-[#111111]/10'
              }`}
            >
              <div>
                <span
                  className={`font-serif text-lg font-semibold tabular-nums ${
                    concept.featured ? 'text-[#C69B46]' : 'text-[#A67E30]'
                  }`}
                >
                  {concept.number}
                </span>
                <h3
                  className={`mt-3 text-lg font-semibold ${
                    concept.featured ? 'text-white' : 'text-[#111111]'
                  }`}
                >
                  {concept.title}
                </h3>
              </div>
              <p
                className={`mt-3 text-sm leading-relaxed ${
                  concept.featured ? 'text-white/80' : 'text-[#111111]/75'
                }`}
              >
                {concept.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
