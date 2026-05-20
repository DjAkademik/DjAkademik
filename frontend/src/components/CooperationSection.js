import { useLanguage } from "@/context/LanguageContext";

export default function CooperationSection() {
  const { t } = useLanguage();

  return (
    <section id="cooperation" data-testid="cooperation-section" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <p className="uppercase tracking-[0.2em] text-xs font-body font-semibold text-spa-gold mb-3">
            {t.cooperation.title}
          </p>
          <h2 data-testid="cooperation-title" className="font-heading text-3xl sm:text-4xl text-spa-dark tracking-tight mb-4">
            {t.cooperation.subtitle}
          </h2>

          <div className="space-y-3 mt-8 text-left">
            {t.cooperation.offers.map((offer, i) => (
              <p key={i} data-testid={`cooperation-offer-${i}`} className="font-body text-spa-dark text-sm font-semibold leading-relaxed bg-gray-50 rounded-xl p-5 border border-gray-100">
                {offer}
              </p>
            ))}
          </div>

          <div className="mt-10 pt-8 border-t border-gray-100 space-y-2">
            <p className="text-xs text-gray-500 font-body">{t.cooperation.studioInfo}</p>
            <p className="text-xs text-gray-500 font-body">{t.cooperation.founderLine}</p>
            <p className="font-heading text-lg text-spa-dark">{t.cooperation.founderName}</p>
            <p className="text-spa-gold font-body text-sm font-medium">+371-24799533</p>
            <p className="text-xs text-gray-400 font-body">{t.cooperation.copyright}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
