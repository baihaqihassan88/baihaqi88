import { siteConfig } from '../config/siteConfig';

export function SocialProofSection() {
  return (
    <section id="perkongsian" className="bg-[#F5F5F5] py-20 lg:py-28 border-b border-[#111111]/10">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold text-[#A67E30] tracking-wide mb-3">
            Pengalaman &amp; Perspektif Komuniti
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-[#111111] text-balance leading-[1.2]">
            {siteConfig.socialProof.title}
          </h2>
          <p className="mt-5 text-base text-[#111111]/75 leading-relaxed">
            {siteConfig.socialProof.intro}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-6">
          {siteConfig.socialProof.perspectives.map((item) => (
            <article
              key={item.role}
              className="p-7 rounded-xl bg-white border border-[#111111]/10 flex flex-col justify-between"
            >
              <div>
                <p className="text-xs font-semibold text-[#A67E30]">
                  {item.focusArea}
                </p>
                <h3 className="mt-2 font-serif text-xl font-semibold text-[#111111]">
                  {item.role}
                </h3>
                <p className="mt-1 text-xs text-[#111111]/60">{item.context}</p>
                <p className="mt-5 text-sm text-[#111111]/80 leading-relaxed">
                  &ldquo;{item.reflection}&rdquo;
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-[#111111]/10 text-xs text-[#111111]/55">
                Komuniti Team Freedom <span aria-hidden="true">·</span> Malaysia
              </div>
            </article>
          ))}
        </div>

        {/* Transparent Verification Note */}
        <p className="mt-8 text-xs text-[#111111]/60 leading-relaxed max-w-3xl">
          {siteConfig.socialProof.verificationNote}
        </p>
      </div>
    </section>
  );
}
