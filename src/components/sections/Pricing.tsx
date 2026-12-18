"use client";

import { ShieldCheck } from "lucide-react";
import Section from "@/components/ui/Section";
import SectionHeader from "@/components/ui/SectionHeader";
import PriceCard from "@/components/ui/PriceCard";
import { pricing as pricingFallback } from "@/lib/data";
import type { PricingPlan } from "@/lib/types";

export default function Pricing({
  pricing = pricingFallback,
}: {
  pricing?: PricingPlan[];
}) {

  return (
    <Section id="pricing">
      <SectionHeader
        eyebrow="Цены"
        title="Выберите подходящий формат"
        subtitle="Три тарифа — от базового доступа к материалам до персонального менторства под ключ."
      />

      <div className="grid gap-6 md:grid-cols-2 lg:gap-8 xl:grid-cols-3 items-stretch">
        {pricing.map((plan, index) => (
          <PriceCard
            key={plan.id}
            name={plan.name}
            price={plan.price}
            oldPrice={plan.oldPrice}
            description={plan.description}
            features={plan.features}
            cta={plan.cta}
            popular={plan.popular}
            ctaClassName="bg-text-primary text-background hover:bg-secondary"
            index={index}
            className={
              index === pricing.length - 1
                ? "md:col-span-2 md:mx-auto md:w-full md:max-w-[calc(50%-0.75rem)] xl:col-span-1 xl:max-w-none"
                : ""
            }
          />
        ))}
      </div>

      {/* Guarantee note */}
      <p className="mt-8 flex items-center justify-center gap-2 text-center text-sm text-text-secondary">
        <ShieldCheck className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
        14 дней на возврат средств без вопросов · Рассрочка 0% на 3 и 6 месяцев
      </p>
    </Section>
  );
}
