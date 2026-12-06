import { useState } from 'react';
import { MessageCircle, ArrowUpRight } from 'lucide-react';
import { siteConfig, buildWhatsAppUrl } from '../config/siteConfig';

export function FinalCtaSection() {
  const [visitorName, setVisitorName] = useState('');
  const [visitorRole, setVisitorRole] = useState('');

  const whatsappHref = buildWhatsAppUrl(visitorName, visitorRole);

  return (
    <section id="hubungi" className="bg-[#111111] text-white py-20 lg:py-28">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Persuasive Storytelling CTA */}
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold text-[#C69B46] tracking-wide mb-3">
              Langkah Pertama Anda
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold tracking-tight text-white text-balance leading-[1.18]">
              {siteConfig.finalCta.title}
            </h2>

            <div className="mt-7 space-y-4 text-base sm:text-lg text-white/80 leading-relaxed max-w-xl tracking-[0.01em]">
              {siteConfig.finalCta.paragraphs.map((line, index) => (
                <p key={index}>{line}</p>
              ))}
            </div>
          </div>

          {/* Right Interactive WhatsApp Message Card */}
          <div className="lg:col-span-5 bg-[#1B1B1B] rounded-xl p-6 sm:p-8 border border-white/15">
            <h3 className="font-serif text-xl font-semibold text-white">
              Mulakan Perbualan Ringkas
            </h3>
            <p className="mt-2 text-sm text-white/70 leading-relaxed">
              Isi maklumat ringkas di bawah (pilihan) atau terus tekan butang WhatsApp untuk berhubung dengan Dr. Baihaqi.
            </p>

            <div className="mt-6 space-y-4">
              <div>
                <label htmlFor="visitor-name" className="block text-xs font-medium text-white/80 mb-1.5">
                  Nama Anda (Pilihan)
                </label>
                <input
                  id="visitor-name"
                  type="text"
                  value={visitorName}
                  onChange={(e) => setVisitorName(e.target.value)}
                  placeholder="Contoh: Ahmad Amirul"
                  className="w-full px-3.5 py-2.5 text-sm text-white bg-[#111111] border border-white/15 rounded-md placeholder:text-white/35 focus:border-[#C69B46] focus:outline-none min-h-[44px]"
                />
              </div>

              <div>
                <label htmlFor="visitor-role" className="block text-xs font-medium text-white/80 mb-1.5">
                  Bidang Kerjaya Semasa (Pilihan)
                </label>
                <input
                  id="visitor-role"
                  type="text"
                  value={visitorRole}
                  onChange={(e) => setVisitorRole(e.target.value)}
                  placeholder="Contoh: Penjawat Awam / Jurutera / Guru"
                  className="w-full px-3.5 py-2.5 text-sm text-white bg-[#111111] border border-white/15 rounded-md placeholder:text-white/35 focus:border-[#C69B46] focus:outline-none min-h-[44px]"
                />
              </div>

              <div className="p-3.5 rounded-md bg-[#111111] border border-white/10">
                <p className="text-xs text-white/50 mb-1">Pratonton Mesej WhatsApp:</p>
                <p className="text-xs text-white/85 leading-relaxed">
                  &ldquo;{siteConfig.contact.defaultWhatsappMessage}
                  {(visitorName.trim() || visitorRole.trim()) &&
                    ` (${[
                      visitorName.trim() ? `Nama saya ${visitorName.trim()}` : '',
                      visitorRole.trim() ? `latar belakang kerjaya: ${visitorRole.trim()}` : '',
                    ]
                      .filter(Boolean)
                      .join(', ')}).`}
                  &rdquo;
                </p>
              </div>

              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-4 text-sm font-semibold text-[#111111] bg-[#C69B46] rounded-md hover:bg-[#d5aa54] transition-colors whitespace-nowrap min-h-[48px]"
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{siteConfig.finalCta.buttonLabel}</span>
                <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
