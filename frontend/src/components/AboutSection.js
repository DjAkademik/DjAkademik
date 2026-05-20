import { useLanguage } from "@/context/LanguageContext";

export default function AboutSection() {
  const { t } = useLanguage();

  return (
    <section id="about" data-testid="about-section" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-start">
          <div className="lg:col-span-3">
            <p className="uppercase tracking-[0.2em] text-xs font-body font-semibold text-spa-gold mb-3">
              ANDRE SPA
            </p>
            <h2 data-testid="about-title" className="font-heading text-3xl sm:text-4xl text-spa-dark tracking-tight mb-8">
              {t.about.title}
            </h2>
            <div className="space-y-4">
              {t.about.content.map((p, i) => (
                <p key={i} className="text-gray-600 font-body text-base leading-relaxed">
                  {i === 0 ? <strong className="text-spa-dark">{p}</strong> : p}
                </p>
              ))}
            </div>
            <div className="mt-8 pt-6 border-t border-gray-100">
              <p className="text-gray-500 text-sm font-body">{t.about.founder}</p>
              <p className="text-spa-dark font-heading text-xl mt-1">{t.about.founderName}</p>
            </div>
          </div>

          <div className="lg:col-span-2">
            <div className="bg-spa-soft-green rounded-2xl p-8 border border-green-100">
              <h3 className="font-heading text-xl text-spa-dark mb-5">{t.sidebar.locations}</h3>
              <div className="space-y-4 text-sm font-body text-gray-600">
                <div>
                  <p className="font-semibold text-spa-dark">{t.sidebar.studio1}</p>
                  <p className="mt-1">{t.sidebar.schedule1}</p>
                  <p className="text-xs text-gray-400 mt-1">{t.sidebar.scheduleNote}</p>
                </div>
                <div className="pt-3 border-t border-green-100">
                  <p className="font-semibold text-spa-dark">{t.sidebar.reserve}</p>
                  <p className="mt-1">{t.sidebar.reserveTime}</p>
                  <p className="text-spa-gold font-medium mt-1">{t.sidebar.whatsapp}</p>
                </div>
                <div className="pt-3 border-t border-green-100">
                  <p>{t.sidebar.consult}</p>
                  <p className="text-spa-dark font-medium mt-1">{t.sidebar.consultName}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
