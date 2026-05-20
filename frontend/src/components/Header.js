import { useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { Menu, X } from "lucide-react";

const LANGS = [
  { code: "lv", label: "LV" },
  { code: "ru", label: "RU" },
  { code: "en", label: "EN" },
  { code: "de", label: "DE" },
];

const NAV_KEYS = ["parMani", "kontakti", "apmaksa", "konsultacija", "sadarbiba"];
const SECTION_IDS = {
  parMani: "about",
  kontakti: "contacts",
  apmaksa: "payment",
  konsultacija: "consultation",
  sadarbiba: "cooperation",
};

export default function Header() {
  const { lang, setLang, t } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);

  const scrollTo = (key) => {
    const el = document.getElementById(SECTION_IDS[key]);
    if (el) el.scrollIntoView({ behavior: "smooth" });
    setMobileOpen(false);
  };

  return (
    <header data-testid="main-header" className="sticky top-0 z-40 bg-white/95 backdrop-blur-xl border-b border-gray-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <a href="/" data-testid="header-logo" className="flex-shrink-0">
            <h1 className="font-heading text-2xl lg:text-3xl tracking-tight">
              <span className="text-spa-black">ANDR</span>
              <span className="text-spa-gold">E</span>
              <span className="text-spa-black italic ml-1">SPA</span>
            </h1>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1" data-testid="desktop-nav">
            {NAV_KEYS.map((key) => (
              <button
                key={key}
                onClick={() => scrollTo(key)}
                data-testid={`nav-${key}`}
                className="px-3 py-2 text-sm font-body text-spa-dark hover:text-spa-gold transition-colors tracking-wide"
              >
                {t.nav[key]}
              </button>
            ))}
          </nav>

          {/* Language Switcher */}
          <div className="flex items-center gap-1" data-testid="language-switcher">
            {LANGS.map((l) => (
              <button
                key={l.code}
                onClick={() => setLang(l.code)}
                data-testid={`lang-${l.code}`}
                className={`px-2.5 py-1 text-xs font-bold rounded-md transition-all duration-200 ${
                  lang === l.code
                    ? "bg-spa-gold text-white shadow-md"
                    : "text-spa-dark hover:bg-gray-100"
                }`}
              >
                {l.label}
              </button>
            ))}

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden ml-2 p-2 text-spa-dark"
              data-testid="mobile-menu-toggle"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Nav */}
        {mobileOpen && (
          <nav className="lg:hidden pb-4 border-t border-gray-100 pt-3" data-testid="mobile-nav">
            {NAV_KEYS.map((key) => (
              <button
                key={key}
                onClick={() => scrollTo(key)}
                data-testid={`mobile-nav-${key}`}
                className="block w-full text-left px-3 py-2.5 text-sm font-body text-spa-dark hover:text-spa-gold hover:bg-gray-50 transition-colors"
              >
                {t.nav[key]}
              </button>
            ))}
          </nav>
        )}
      </div>
    </header>
  );
}
