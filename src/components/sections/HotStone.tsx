import { ArrowRight, CheckCircle2, Flame } from "lucide-react";
import Section from "@/components/ui/Section";
import OptimizedImage from "@/components/ui/OptimizedImage";
import {
  CirculationIcon,
  LiftingIcon,
  RelaxIcon,
} from "@/components/ui/HotStoneIcons";
import { hotStoneCourse as hotStoneFallback } from "@/lib/data";
import type { HotStoneCourse } from "@/lib/types";

const BENEFIT_ICONS = {
  relax: RelaxIcon,
  circulation: CirculationIcon,
  lifting: LiftingIcon,
} as const;

export default function HotStone({
  course = hotStoneFallback,
}: {
  course?: HotStoneCourse;
}) {
  return (
    <Section id="hot-stone" className="bg-surface/40">
      <div className="relative overflow-hidden rounded-3xl border border-border bg-background px-5 py-8 sm:px-10 sm:py-10 lg:px-14 lg:py-16">
        {/* Decorative glows — existing palette only */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-dusty-rose-300/30 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-32 -left-24 h-80 w-80 rounded-full bg-champagne-300/30 blur-3xl"
        />

        <div className="relative grid gap-x-12 gap-y-8 lg:grid-cols-[1.18fr_0.82fr] lg:gap-x-14 lg:gap-y-10">
          {/* ── Illustration ── */}
          <figure className="min-w-0 lg:col-start-1 lg:row-start-1">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-border bg-surface">
              <OptimizedImage
                src="/images/hot-stone-illustration.jpg"
                alt="Массаж горячими камнями: расслабленная женщина лежит на животе, на её спине разложены разогретые базальтовые камни"
                fill
                sizes="(max-width: 1023px) 100vw, 45vw"
                className="object-cover"
              />
            </div>
          </figure>

          {/* ── Title + intro ── */}
          <div className="min-w-0 lg:col-start-2 lg:row-start-1">
            <p className="mb-5 inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-primary/40 bg-primary/10 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-primary sm:px-4 sm:tracking-[0.18em]">
              <Flame className="h-3.5 w-3.5" aria-hidden="true" />
              {course.eyebrow}
            </p>

            <h2 className="font-serif text-3xl font-bold leading-tight text-text-primary sm:text-4xl lg:text-5xl">
              {course.title}
            </h2>

            <p className="mt-5 text-lg leading-relaxed text-text-secondary">
              {course.subtitle}
            </p>

            <div className="mt-5 space-y-3 text-sm leading-relaxed text-text-secondary">
              {course.intro.map((paragraph) => (
                <p key={paragraph} className="text-text-secondary">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

          {/* ── Benefits + audience ── */}
          <div className="min-w-0 lg:col-start-1 lg:row-start-2">
            <div className="grid gap-3 sm:grid-cols-3">
              {course.benefits.map((benefit) => {
                const Icon = BENEFIT_ICONS[benefit.icon];
                return (
                  <div
                    key={benefit.title}
                    className="flex items-center gap-2 rounded-2xl border border-border bg-surface px-2.5 py-4 text-left"
                  >
                    <Icon className="h-[45px] w-[45px] shrink-0 text-[color:var(--champagne-800)]" />
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-text-primary">
                        {benefit.title}
                      </p>
                      <p className="mt-1 text-xs text-text-secondary">
                        {benefit.text}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-5 rounded-2xl border border-border bg-surface p-5">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">
                Для кого
              </p>
              <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                {course.audience}
              </p>
            </div>
          </div>

          {/* ── Program ── */}
          <div className="min-w-0 lg:col-start-2 lg:row-span-2 lg:row-start-2">
            <div className="h-full rounded-2xl border border-border bg-surface p-6 lg:p-7">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">
                На обучении вы
              </p>
              <ul className="mt-4 list-none space-y-3 p-0">
                {course.program.map((item) => (
                  <li
                    key={item}
                    className="flex gap-3 text-sm leading-relaxed text-text-primary"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* ── Price band: на десктопе под «Для кого», на мобильном после программы ── */}
          <div className="min-w-0 flex flex-col items-center gap-6 rounded-2xl border border-primary/40 bg-surface p-6 text-center sm:flex-row sm:justify-between sm:p-7 sm:text-left lg:col-start-1 lg:row-start-3 lg:-mt-5 lg:self-start">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-primary">
                {course.priceLabel}
              </p>
              <p className="mt-1 font-serif text-5xl font-bold text-text-primary">
                {course.price}
              </p>
              <p className="mt-1 text-xs text-text-secondary">{course.note}</p>
            </div>

            <a
              href="#contact"
              className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-full bg-text-primary px-8 py-3.5 text-sm font-bold text-background transition-colors hover:bg-secondary"
            >
              {course.cta}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        <p className="relative mt-8 text-center text-xs leading-relaxed text-text-secondary lg:mt-10">
          {course.footer}
        </p>
      </div>
    </Section>
  );
}
