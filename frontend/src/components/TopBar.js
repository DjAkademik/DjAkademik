import { useLanguage } from "@/context/LanguageContext";
import { Phone, Mail } from "lucide-react";

export default function TopBar() {
  const { t } = useLanguage();

  return (
    <div data-testid="top-bar" className="bg-spa-black text-white text-sm py-2.5 px-4 relative z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <div className="flex items-center gap-6">
          <a
            href="tel:+37124799533"
            data-testid="top-bar-phone"
            className="flex items-center gap-2 text-spa-gold hover:text-white transition-colors"
          >
            <Phone className="w-3.5 h-3.5" />
            <span>{t.phone}</span>
          </a>
          <a
            href="mailto:andrespa.riga@gmail.com"
            data-testid="top-bar-email"
            className="flex items-center gap-2 text-spa-gold hover:text-white transition-colors"
          >
            <Mail className="w-3.5 h-3.5" />
            <span>{t.email}</span>
          </a>
        </div>
        <div className="hidden sm:flex items-center gap-2 text-gray-400 text-xs">
          <a href="https://www.facebook.com/djakadem1k" target="_blank" rel="noopener noreferrer" className="hover:text-spa-gold transition-colors" data-testid="top-facebook">Facebook</a>
          <span>|</span>
          <a href="https://www.instagram.com/andrespa.riga" target="_blank" rel="noopener noreferrer" className="hover:text-spa-gold transition-colors" data-testid="top-instagram">Instagram</a>
          <span>|</span>
          <a href="https://t.me/andrejsvorona" target="_blank" rel="noopener noreferrer" className="hover:text-spa-gold transition-colors" data-testid="top-telegram">Telegram</a>
        </div>
      </div>
    </div>
  );
}
