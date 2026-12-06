import { siteConfig } from '../config/siteConfig';
import { ResilientImage } from './ResilientImage';

export function StorySection() {
  return (
    <section id="kisah" className="bg-[#111111] text-white py-20 lg:py-28 border-b border-white/10">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* Left Portrait Slot */}
          <div className="lg:col-span-5">
            <div className="relative h-full min-h-[380px] sm:min-h-[440px] rounded-xl overflow-hidden border border-white/15 bg-[#1a1a1a]">
              <ResilientImage
                src={siteConfig.images.founderPortrait}
                alt="Dr. Baihaqi dan isteri beliau Aisyah, pengasas Freedom Baihaqi Aisyah dan mentor Team Freedom"
                className="w-full h-full object-cover object-top"
                fallbackTitle="Dr. Baihaqi & Aisyah"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#111111]/85 via-transparent to-transparent pointer-events-none"
              />
              <div className="absolute bottom-5 left-5 right-5">
                <p className="font-serif text-lg font-semibold text-white">Dr. Baihaqi &amp; Aisyah</p>
                <p className="text-xs text-white/75 mt-1 tracking-[0.01em]">
                  Doktor Perubatan Kerajaan <span aria-hidden="true">·</span> Tahap Diamond Amway{' '}
                  <span aria-hidden="true">·</span> Team Freedom
                </p>
              </div>
            </div>
          </div>

          {/* Right Narrative */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              <p className="text-xs font-semibold text-[#C69B46] tracking-wide mb-3">
                {siteConfig.story.subtitle}
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-white text-balance leading-[1.2]">
                {siteConfig.story.title}
              </h2>

              <div className="mt-7 space-y-5 text-base text-white/80 leading-relaxed tracking-[0.01em] max-w-prose">
                {siteConfig.story.paragraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </div>

            {/* Verified Personal Milestones */}
            <div className="mt-10 pt-8 border-t border-white/15 grid grid-cols-2 gap-6">
              {siteConfig.story.milestones.map((item) => (
                <div key={item.label}>
                  <p className="text-xs text-white/55">{item.label}</p>
                  <p className="mt-1 text-sm sm:text-base font-semibold text-white">
                    {item.value}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
