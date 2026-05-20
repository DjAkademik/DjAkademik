import { useLanguage } from "@/context/LanguageContext";

const HERO_IMG = "https://static.prod-images.emergentagent.com/jobs/9fc60a3c-a5e3-4821-bb08-2b1f11497201/images/6dcf24b61fcf0e04e7e296d0933ec6d34e5c7d73f2098b0d72709062cc8e948f.png";

export default function HeroSection() {
  const { t } = useLanguage();

  const scrollToServices = () => {
    const el = document.getElementById("services");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section data-testid="hero-section" className="relative min-h-[80vh] flex items-center overflow-hidden">
      <img
        src={HERO_IMG}
        alt="ANDRE SPA"
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/60 to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="max-w-2xl">
          <p className="uppercase tracking-[0.25em] text-spa-gold text-xs font-body font-semibold mb-6 opacity-0 animate-fade-in-up">
            {t.hero.subtitle}
          </p>
          <h1
            data-testid="hero-title"
            className="font-heading text-5xl sm:text-6xl lg:text-7xl text-white tracking-tight leading-none mb-6 opacity-0 animate-fade-in-up animation-delay-200"
          >
            ANDR<span className="text-spa-gold">E</span> <span className="italic">SPA</span>
          </h1>
          <p
            data-testid="hero-description"
            className="text-gray-300 text-base sm:text-lg font-body leading-relaxed mb-10 max-w-lg opacity-0 animate-fade-in-up animation-delay-400"
          >
            {t.hero.description}
          </p>
          <button
            onClick={scrollToServices}
            data-testid="hero-cta"
            className="bg-spa-gold text-white hover:bg-spa-gold-dark px-8 py-4 rounded-full font-body uppercase tracking-[0.15em] text-sm font-medium transition-all duration-300 hover:shadow-lg hover:shadow-spa-gold/25 opacity-0 animate-fade-in-up animation-delay-600"
          >
            {t.hero.cta}
          </button>
        </div>
      </div>
    </section>
  );
}
