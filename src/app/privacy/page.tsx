import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import Navbar from "@/components/sections/Navbar";
import Footer from "@/components/sections/Footer";
import { email, brand, navLinks } from "@/lib/data";

const privacyNavLinks = navLinks.map((link) => ({
  ...link,
  href: `/${link.href}`,
}));

export const metadata: Metadata = {
  title: "Политика конфиденциальности — Alena Tzur",
  description:
    "Как школа Alena Tzur собирает, использует и защищает персональные данные посетителей сайта.",
};

const sections = [
  {
    title: "1. Какие данные мы собираем",
    paragraphs: [
      "Мы собираем только те данные, которые вы добровольно указываете в форме заявки: имя, адрес электронной почты, номер телефона (необязательно) и текст сообщения.",
      "Также автоматически могут обрабатываться технические данные, необходимые для работы сайта: IP-адрес, тип браузера и устройства, дата и время запроса. Эти данные используются в обезличенном виде для обеспечения безопасности и работоспособности сайта.",
    ],
  },
  {
    title: "2. Зачем мы обрабатываем данные",
    paragraphs: [
      "Данные из формы используются исключительно для того, чтобы связаться с вами по поводу курса, ответить на вопросы, подобрать формат обучения и согласовать запись.",
      "Мы не используем ваши данные для автоматических рассылок без отдельного согласия и не продаём их третьим лицам.",
    ],
  },
  {
    title: "3. Правовые основания и срок хранения",
    paragraphs: [
      "Обработка осуществляется на основании вашего согласия, которое вы даёте при отправке формы, а также для совершения действий по вашей просьбе до заключения договора.",
      "Мы храним данные заявки не дольше, чем это необходимо для обработки обращения и последующей коммуникации, либо до отзыва согласия.",
    ],
  },
  {
    title: "4. Передача третьим лицам",
    paragraphs: [
      "Для доставки писем с заявками используется сервис Resend, для размещения сайта — Vercel. Эти поставщики обрабатывают данные по нашему поручению и в объёме, необходимом для оказания услуг.",
      "Иным третьим лицам данные передаются только если это требуется по закону или необходимо для защиты прав и безопасности.",
    ],
  },
  {
    title: "5. Ваши права",
    paragraphs: [
      "Вы вправе запросить доступ к своим персональным данным, их исправление или удаление, а также отозвать согласие на обработку. Для этого свяжитесь с нами по электронной почте, указанной ниже.",
      "Мы постараемся ответить на ваш запрос в течение 30 дней.",
    ],
  },
  {
    title: "6. Cookies и аналитика",
    paragraphs: [
      "Сайт может использовать технически необходимые cookies для корректной работы интерфейса. Мы не используем рекламные трекеры и не передаём данные для поведенческой рекламы.",
    ],
  },
  {
    title: "7. Безопасность",
    paragraphs: [
      "Мы принимаем разумные организационные и технические меры для защиты данных от несанкционированного доступа, изменения или утраты. При этом ни один способ передачи данных через интернет не может гарантировать абсолютную безопасность.",
    ],
  },
];

export default function PrivacyPage() {
  return (
    <div id="top">
      <Navbar navLinks={privacyNavLinks} />
      <main id="main-content" className="bg-background pt-28 pb-16 lg:pt-36 lg:pb-24">
        <div className="mx-auto max-w-3xl px-5 lg:px-10">
          <Link
            href="/"
            className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-text-secondary transition-colors hover:text-primary"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            На главную
          </Link>

          <h1 className="mb-4 font-serif text-4xl font-bold text-text-primary lg:text-5xl">
            Политика конфиденциальности
          </h1>
          <p className="mb-10 text-sm text-text-secondary">
            Обновлено: 20 октября 2026 г.
          </p>

          <p className="mb-10 text-base leading-relaxed text-text-secondary">
            Настоящая политика описывает, как {brand} собирает, использует и
            защищает персональные данные посетителей сайта. Отправляя форму
            заявки, вы подтверждаете, что ознакомились с этой политикой.
          </p>

          <div className="space-y-8">
            {sections.map((section) => (
              <section key={section.title}>
                <h2 className="mb-3 font-serif text-2xl font-bold text-text-primary">
                  {section.title}
                </h2>
                {section.paragraphs.map((paragraph) => (
                  <p
                    key={paragraph}
                    className="mb-3 text-base leading-relaxed text-text-secondary last:mb-0"
                  >
                    {paragraph}
                  </p>
                ))}
              </section>
            ))}
          </div>

          <section className="mt-10 rounded-2xl border border-border bg-surface p-6">
            <h2 className="mb-2 font-serif text-2xl font-bold text-text-primary">
              8. Контакты
            </h2>
            <p className="text-base leading-relaxed text-text-secondary">
              По вопросам обработки персональных данных пишите на{" "}
              <a
                href={`mailto:${email}`}
                className="font-medium text-primary underline underline-offset-2"
              >
                {email}
              </a>
              .
            </p>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
