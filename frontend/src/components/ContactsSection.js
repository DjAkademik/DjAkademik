import { useLanguage } from "@/context/LanguageContext";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

export default function ContactsSection() {
  const { t } = useLanguage();

  return (
    <section id="contacts" data-testid="contacts-section" className="py-20 lg:py-28 bg-spa-black text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <p className="uppercase tracking-[0.2em] text-xs font-body font-semibold text-spa-gold mb-3">
            ANDRE SPA
          </p>
          <h2 data-testid="contacts-title" className="font-heading text-3xl sm:text-4xl text-white tracking-tight">
            {t.contacts.title}
          </h2>
        </div>

        <div className="max-w-3xl mx-auto">
          <h3 data-testid="salon-name" className="font-heading text-2xl text-spa-gold mb-8 text-center">
            {t.contacts.salonName}
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="bg-white/5 rounded-2xl p-6 border border-white/10">
              <MapPin className="w-5 h-5 text-spa-gold mb-3" />
              <p className="text-xs text-gray-400 uppercase tracking-wider mb-1">{t.contacts.addressLabel}</p>
              <p className="font-body text-white font-medium">{t.contacts.address}</p>
            </div>

            <div className="bg-white/5 rounded-2xl p-6 border border-white/10">
              <Clock className="w-5 h-5 text-spa-gold mb-3" />
              <p className="text-xs text-gray-400 uppercase tracking-wider mb-1">{t.contacts.scheduleLabel}</p>
              <p className="font-body text-white font-medium">{t.contacts.schedule}</p>
            </div>

            <div className="bg-white/5 rounded-2xl p-6 border border-white/10">
              <Phone className="w-5 h-5 text-spa-gold mb-3" />
              <p className="text-xs text-gray-400 uppercase tracking-wider mb-1">{t.contacts.phoneLabel}</p>
              <p className="font-body text-white font-medium">{t.contacts.phoneText}</p>
            </div>

            <div className="bg-white/5 rounded-2xl p-6 border border-white/10">
              <Mail className="w-5 h-5 text-spa-gold mb-3" />
              <p className="text-xs text-gray-400 uppercase tracking-wider mb-1">{t.contacts.emailLabel}</p>
              <p className="font-body text-white font-medium">{t.contacts.emailText}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
