import { useLanguage } from "@/context/LanguageContext";
import { Gift } from "lucide-react";

export default function ConsultationSection() {
  const { t } = useLanguage();

  return (
    <section id="consultation" data-testid="consultation-section" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-10">
            <p className="uppercase tracking-[0.2em] text-xs font-body font-semibold text-spa-gold mb-3">
              {t.consultation.title}
            </p>
            <h2 data-testid="consultation-title" className="font-heading text-3xl sm:text-4xl text-spa-dark tracking-tight mb-4">
              {t.consultation.subtitle}
            </h2>
            <p className="text-sm text-gray-500 font-body">{t.consultation.studioInfo}</p>
            <p className="text-sm text-gray-600 font-body mt-2">{t.consultation.contactText}</p>
          </div>

          <div className="space-y-4 mt-8">
            {t.consultation.offers.map((offer, i) => (
              <div
                key={i}
                data-testid={`consultation-offer-${i}`}
                className="bg-spa-soft-green rounded-2xl p-6 border border-green-100 flex items-start gap-4"
              >
                <Gift className="w-5 h-5 text-spa-green mt-0.5 flex-shrink-0" />
                <p className="font-body text-spa-dark text-sm font-semibold leading-relaxed">{offer}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
