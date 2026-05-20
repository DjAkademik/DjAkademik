import { useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { Clock, ChevronDown, ChevronUp } from "lucide-react";

const CATEGORY_IMAGES = {
  klasiska: "https://static.prod-images.emergentagent.com/jobs/9fc60a3c-a5e3-4821-bb08-2b1f11497201/images/dfc3bda6326ab412f81e87285d724016e983daa7fc70decb80f30846e4f8a917.png",
  sporta: "https://static.prod-images.emergentagent.com/jobs/9fc60a3c-a5e3-4821-bb08-2b1f11497201/images/d01199616644c22700f7da579142db71f1e44bbf9afd33c5c23320773b74349b.png",
  relax: "https://static.prod-images.emergentagent.com/jobs/9fc60a3c-a5e3-4821-bb08-2b1f11497201/images/e4e0dba9292aa3b88651cd5279c1b9dc70c1884fd431134479d5f9315bbeaf29.png",
  anticellulite: "https://static.prod-images.emergentagent.com/jobs/9fc60a3c-a5e3-4821-bb08-2b1f11497201/images/8acaaa87c51a9b6033196487795d079c9722412173c2ca6f9cadeefaa2222255.png",
  limfodrenaza: "https://static.prod-images.emergentagent.com/jobs/9fc60a3c-a5e3-4821-bb08-2b1f11497201/images/c22b4f0a075c72e4b379f949318e31b9a862055c85ae2ca1e5413e7b37b998be.png",
  davanu: "https://static.prod-images.emergentagent.com/jobs/9fc60a3c-a5e3-4821-bb08-2b1f11497201/images/5cdd02425900037fe70064bad3c68a0289442be657fe0486159766503ae35635.png",
};

function ServiceCard({ category, index }) {
  const { t } = useLanguage();
  const [expanded, setExpanded] = useState(false);
  const img = CATEGORY_IMAGES[category.id];
  const initialItems = category.items.slice(0, 4);
  const hasMore = category.items.length > 4;
  const displayItems = expanded ? category.items : initialItems;

  return (
    <div
      data-testid={`category-card-${category.id}`}
      className="bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 group flex flex-col h-full"
      style={{ animationDelay: `${index * 100}ms` }}
    >
      <div className="h-52 overflow-hidden relative">
        <img
          src={img}
          alt={category.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
        <h3
          data-testid={`category-name-${category.id}`}
          className="absolute bottom-4 left-5 right-5 font-heading text-xl text-white drop-shadow-lg"
        >
          {category.name}
        </h3>
      </div>

      <div className="p-5 flex-1 flex flex-col">
        <div className="space-y-0 flex-1">
          {displayItems.map((item, i) => (
            <div
              key={i}
              data-testid={`service-item-${category.id}-${i}`}
              className="flex justify-between items-start py-2.5 border-b border-gray-50 last:border-0"
            >
              <div className="flex-1 pr-3">
                <p className="text-spa-dark text-sm font-body font-medium leading-snug">{item.name}</p>
                {item.duration && (
                  <span className="inline-flex items-center gap-1 text-xs text-gray-400 mt-1">
                    <Clock className="w-3 h-3" />
                    {item.duration}
                  </span>
                )}
              </div>
              {item.price && (
                <span className="text-spa-gold font-semibold text-sm font-body whitespace-nowrap">
                  {item.price} {t.eur}
                </span>
              )}
            </div>
          ))}
        </div>

        {hasMore && (
          <button
            onClick={() => setExpanded(!expanded)}
            data-testid={`expand-${category.id}`}
            className="mt-3 flex items-center justify-center gap-1 text-xs text-spa-gold hover:text-spa-gold-dark font-medium transition-colors"
          >
            {expanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
            {expanded ? "" : `+${category.items.length - 4}`}
          </button>
        )}
      </div>
    </div>
  );
}

export default function ServiceCategories() {
  const { t } = useLanguage();

  return (
    <section id="services" data-testid="services-section" className="py-20 lg:py-28 bg-spa-soft-gray">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <p className="uppercase tracking-[0.2em] text-xs font-body font-semibold text-spa-gold mb-3">
            {t.categoriesSubtitle}
          </p>
          <h2 data-testid="services-title" className="font-heading text-3xl sm:text-4xl text-spa-dark tracking-tight">
            {t.categoriesTitle}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {t.categories.map((cat, i) => (
            <ServiceCard key={cat.id} category={cat} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
