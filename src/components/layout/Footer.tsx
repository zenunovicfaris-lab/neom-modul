import Image from "next/image";
import { MapPin, Phone, Mail, MessageCircle } from "lucide-react";

const navLinks = [
  { label: "O nama", href: "#o-nama" },
  { label: "Modeli", href: "#modeli" },
  { label: "Po mjeri", href: "#po-mjeri" },
  { label: "Galerija", href: "#galerija" },
  { label: "Recenzije", href: "#recenzije" },
  { label: "Kontakt", href: "#kontakt" },
];

export function Footer() {
  return (
    <footer className="bg-white border-t border-[#e6e2dc]">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-20">
          {/* Col 1: Logo + tagline */}
          <div>
            <div className="mb-5">
              <Image
                src="/logo/logo.png"
                alt="NOEM Modul"
                width={150}
                height={26}
                className="object-contain"
              />
            </div>
            <p className="text-[14px] text-[#6b6b6b] leading-relaxed mb-6">
              Ručno izrađene saune po mjeri.
            </p>
            <p className="text-[13px] text-[#c4b8a5] tracking-[0.12em] uppercase">
              Jastrebarsko · Hrvatska
            </p>
          </div>

          {/* Col 2: Nav */}
          <div>
            <p className="text-[11px] font-medium tracking-[0.2em] uppercase text-[#8b7355] mb-6">
              Navigacija
            </p>
            <nav className="flex flex-col gap-3">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-[14px] text-[#2c2a26] hover:text-[#8b7355] transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Col 3: Contact */}
          <div>
            <p className="text-[11px] font-medium tracking-[0.2em] uppercase text-[#8b7355] mb-6">
              Kontakt
            </p>
            <div className="flex flex-col gap-4 mb-8">
              <div className="flex items-start gap-3">
                <MapPin size={15} className="text-[#8b7355] mt-0.5 shrink-0" />
                <span className="text-[14px] text-[#6b6b6b]">Jastrebarsko, Hrvatska</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone size={15} className="text-[#8b7355] shrink-0" />
                <a href="tel:+385989212288" className="text-[14px] text-[#6b6b6b] hover:text-[#2c2a26] transition-colors">
                  +385 98 921 2288
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Mail size={15} className="text-[#8b7355] shrink-0" />
                <a href="mailto:marko.rak84@gmail.com" className="text-[14px] text-[#6b6b6b] hover:text-[#2c2a26] transition-colors">
                  marko.rak84@gmail.com
                </a>
              </div>
              <div className="flex items-center gap-3">
                <MessageCircle size={15} className="text-[#8b7355] shrink-0" />
                <span className="text-[14px] text-[#6b6b6b]">WhatsApp dostupan</span>
              </div>
            </div>
            <a
              href="https://wa.me/385989212288"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#2c2a26] text-white rounded-full text-[13px] font-medium hover:bg-[#1a1a1a] transition-colors"
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              Pišite nam na WhatsApp
            </a>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-[#e6e2dc]">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12 py-5 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-[12px] text-[#c4b8a5]">
            © 2026 NOEM modul d.o.o. Sva prava pridržana.
          </p>
          <p className="text-[12px] text-[#c4b8a5]">
            Web dizajn:{" "}
            <a
              href="https://www.fariszenunovic.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#8b7355] font-medium hover:opacity-70 transition-opacity"
            >
              Faris Zenuovic
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
