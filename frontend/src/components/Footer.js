import { useLanguage } from "@/context/LanguageContext";
import { Phone, Mail, MapPin } from "lucide-react";

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer data-testid="footer" className="bg-spa-black text-white py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Brand */}
          <div>
            <h3 className="font-heading text-2xl mb-4">
              ANDR<span className="text-spa-gold">E</span> <span className="italic">SPA</span>
            </h3>
            <div className="flex items-center gap-2 text-sm text-gray-400 mb-2">
              <MapPin className="w-3.5 h-3.5 text-spa-gold" />
              <span>{t.footer.address}</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-400 mb-2">
              <Phone className="w-3.5 h-3.5 text-spa-gold" />
              <a href="tel:+37124799533" className="hover:text-spa-gold transition-colors">+371-24799533</a>
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-400">
              <Mail className="w-3.5 h-3.5 text-spa-gold" />
              <a href="mailto:andrespa.riga@gmail.com" className="hover:text-spa-gold transition-colors">andrespa.riga@gmail.com</a>
            </div>
          </div>

          {/* Social */}
          <div>
            <h4 className="font-body text-sm uppercase tracking-wider text-spa-gold mb-4">{t.footer.social}</h4>
            <div className="space-y-2">
              <a
                href="https://www.facebook.com/djakadem1k"
                target="_blank"
                rel="noopener noreferrer"
                data-testid="footer-facebook"
                className="block text-sm text-gray-400 hover:text-spa-gold transition-colors"
              >
                Facebook
              </a>
              <a
                href="https://www.instagram.com/andrespa.riga"
                target="_blank"
                rel="noopener noreferrer"
                data-testid="footer-instagram"
                className="block text-sm text-gray-400 hover:text-spa-gold transition-colors"
              >
                Instagram
              </a>
              <a
                href="https://t.me/andrejsvorona"
                target="_blank"
                rel="noopener noreferrer"
                data-testid="footer-telegram"
                className="block text-sm text-gray-400 hover:text-spa-gold transition-colors"
              >
                Telegram
              </a>
            </div>
          </div>

          {/* Copyright */}
          <div className="flex flex-col justify-end">
            <p className="text-xs text-gray-500 font-body">{t.footer.rights}</p>
            <p className="text-xs text-gray-600 font-body mt-1">andrespa.riga@gmail.com</p>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/10 text-center">
          <p className="text-xs text-gray-500 font-body">{t.footer.rights}</p>
        </div>
      </div>
    </footer>
  );
}
