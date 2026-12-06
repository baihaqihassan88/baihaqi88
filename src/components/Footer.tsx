import { siteConfig, buildWhatsAppUrl } from '../config/siteConfig';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0B0B0B] text-white/70 border-t border-white/10 py-12">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 border-b border-white/10">
          <div>
            <p className="font-serif text-lg font-semibold text-white">
              {siteConfig.brand.wordmark}
            </p>
            <p className="mt-1 text-xs text-white/60">
              {siteConfig.brand.teamName} <span aria-hidden="true">·</span> {siteConfig.brand.concept}{' '}
              <span aria-hidden="true">·</span> {siteConfig.contact.location}
            </p>
          </div>

          <nav aria-label="Pautan kaki laman" className="flex flex-wrap items-center gap-6 text-xs font-medium">
            {siteConfig.navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-white/70 hover:text-white transition-colors whitespace-nowrap"
              >
                {item.label}
              </a>
            ))}
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#C69B46] hover:underline underline-offset-4 whitespace-nowrap"
            >
              WhatsApp Dr. Baihaqi
            </a>
          </nav>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-white/50 leading-relaxed">
          <p className="max-w-2xl">
            Penafian: Laman ini adalah inisiatif peribadi pemilik perniagaan Amway bebas ({siteConfig.contact.mentorNames}, {siteConfig.brand.teamName}). Hasil perniagaan adalah berbeza bagi setiap individu bergantung kepada usaha, jualan produk, kos dan perkembangan organisasi perniagaan. Tiada jaminan pendapatan tetap.
          </p>
          <p className="shrink-0">
            &copy; {currentYear} {siteConfig.brand.shortName} · {siteConfig.brand.teamName}
          </p>
        </div>
      </div>
    </footer>
  );
}
