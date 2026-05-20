import { useLanguage } from "@/context/LanguageContext";
import { CreditCard } from "lucide-react";

export default function PaymentSection() {
  const { t } = useLanguage();

  return (
    <section id="payment" data-testid="payment-section" className="py-20 lg:py-28 bg-spa-soft-gray">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center">
          <p className="uppercase tracking-[0.2em] text-xs font-body font-semibold text-spa-gold mb-3">
            ANDRE SPA
          </p>
          <h2 data-testid="payment-title" className="font-heading text-3xl sm:text-4xl text-spa-dark tracking-tight mb-8">
            {t.payment.title}
          </h2>

          <div className="space-y-4">
            {t.payment.methods.map((method, i) => (
              <div
                key={i}
                data-testid={`payment-method-${i}`}
                className="bg-white rounded-2xl p-6 border border-gray-100 flex items-start gap-4 text-left shadow-sm"
              >
                <CreditCard className="w-5 h-5 text-spa-gold mt-0.5 flex-shrink-0" />
                <p className="font-body text-gray-600 text-sm leading-relaxed">{method}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
