import { siteConfig } from '../config/siteConfig';
import { ResilientImage } from './ResilientImage';

export function CommunitySection() {
  return (
    <section id="komuniti" className="bg-white py-20 lg:py-28 border-b border-[#111111]/10">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end mb-12">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold text-[#A67E30] tracking-wide mb-3">
              {siteConfig.community.subtitle}
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-[#111111] text-balance leading-[1.2]">
              {siteConfig.community.title}
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-base text-[#111111]/75 leading-relaxed">
              {siteConfig.community.intro}
            </p>
          </div>
        </div>

        {/* 16:9 Community Workshop Image */}
        <div className="relative aspect-video w-full rounded-xl overflow-hidden border border-[#111111]/10 bg-[#F5F5F5] mb-12">
          <ResilientImage
            src={siteConfig.images.communityEvent}
            alt="Sesi latihan, bimbingan mentor dan perbincangan komuniti usahawan Team Freedom"
            className="w-full h-full object-cover object-center"
            fallbackTitle="Aktiviti Latihan & Komuniti Team Freedom"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#111111]/65 via-transparent to-transparent pointer-events-none"
          />
          <div className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 flex flex-col sm:flex-row sm:items-end justify-between gap-2 text-white">
            <p className="text-sm font-medium">
              Ekosistem bimbingan bersama Team Freedom <span aria-hidden="true">·</span> Sesi berkala dalam talian &amp; bersemuka
            </p>
          </div>
        </div>

        {/* 6 Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-8 pt-4">
          {siteConfig.community.pillars.map((pillar) => (
            <div key={pillar.number} className="pt-5 border-t border-[#111111]/15">
              <span className="font-serif text-base font-semibold text-[#A67E30] tabular-nums">
                {pillar.number}
              </span>
              <h3 className="mt-2 text-lg font-semibold text-[#111111]">{pillar.title}</h3>
              <p className="mt-2 text-sm text-[#111111]/75 leading-relaxed">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
