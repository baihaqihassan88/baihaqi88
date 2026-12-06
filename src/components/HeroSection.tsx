import { ArrowRight } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { ResilientImage } from './ResilientImage';

export function HeroSection() {
  return (
    <section id="atas" className="bg-[#111111] text-white border-b border-white/10">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-12 lg:pt-20 lg:pb-16">
        {/* 2-Column Balanced Split with items-stretch */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-between py-2">
            <div>
              <p className="text-xs sm:text-sm font-medium tracking-[0.02em] text-[#C69B46] mb-5">
                {siteConfig.brand.wordmark} <span aria-hidden="true">·</span> {siteConfig.brand.teamName}{' '}
                <span aria-hidden="true">·</span> {siteConfig.brand.concept}
              </p>

              <h1
                className="font-serif font-semibold tracking-tight text-white text-balance leading-[1.15]"
                style={{ fontSize: 'clamp(2.25rem, 4vw, 3.6rem)' }}
              >
                {siteConfig.hero.headline}
              </h1>

              <p className="mt-6 text-base sm:text-lg text-white/80 leading-relaxed max-w-2xl tracking-[0.01em]">
                {siteConfig.hero.subheadline}
              </p>
            </div>

            <div className="mt-8 lg:mt-10 flex flex-col sm:flex-row sm:items-center gap-5">
              <a
                href="#realiti"
                className="inline-flex items-center justify-center gap-3 px-7 py-4 text-sm font-semibold tracking-wide text-[#111111] bg-[#C69B46] rounded-md hover:bg-[#d5aa54] transition-colors duration-200 whitespace-nowrap shrink-0 min-h-[48px]"
              >
                <span>{siteConfig.hero.ctaLabel}</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>

              <p className="text-xs sm:text-sm text-white/65 leading-snug max-w-xs">
                {siteConfig.brand.tagline}
              </p>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative h-full min-h-[280px] sm:min-h-[340px] rounded-xl overflow-hidden border border-white/15 bg-[#1a1a1a]">
              <ResilientImage
                src={siteConfig.images.heroLifestyle}
                alt="Pasangan profesional Muslim Malaysia berbincang tentang perancangan bisnes menggunakan komputer riba di ruang rumah yang tenang"
                className="w-full h-full object-cover object-center"
                fallbackTitle="Freedom Baihaqi Aisyah"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#111111]/70 via-transparent to-transparent pointer-events-none"
              />
              <div className="absolute bottom-4 left-4 right-4 text-xs text-white/90 tracking-[0.01em]">
                Ruang untuk gambar keluarga &amp; gaya hidup profesional Dr. Baihaqi &amp; Aisyah
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Anchor Strip Below Hero Split */}
        <div className="mt-12 lg:mt-16 pt-8 border-t border-white/15 grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {siteConfig.hero.anchorFacts.map((fact) => (
            <div key={fact.label}>
              <p className="text-xs text-white/55 tracking-[0.01em]">{fact.label}</p>
              <p className="mt-1 text-sm sm:text-base font-semibold text-white tracking-[0.01em]">
                {fact.value}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
