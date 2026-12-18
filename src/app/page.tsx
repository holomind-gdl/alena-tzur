import {
  Navbar,
  Hero,
  Modules,
  Curriculum,
  Instructor,
  Pricing,
  HotStone,
  FAQ,
  Contact,
  Footer,
} from "@/components/sections";
import ErrorBoundary from "@/components/ui/ErrorBoundary";
import {
  getCourse,
  getFAQ,
  getInstructor,
  getModules,
  getPricing,
  getSiteSettings,
} from "@/lib/sanity-fetch";

export const revalidate = 60;

export default async function Home() {
  const [siteSettings, course, modules, instructor, pricing, faq] =
    await Promise.all([
      getSiteSettings(),
      getCourse(),
      getModules(),
      getInstructor(),
      getPricing(),
      getFAQ(),
    ]);

  return (
    <div id="top">
      <Navbar navLinks={siteSettings.navLinks} />
      <main id="main-content">
        <ErrorBoundary>
          <Hero course={course} />
        </ErrorBoundary>
        <ErrorBoundary>
          <Modules modules={modules} />
        </ErrorBoundary>
        <ErrorBoundary>
          <Curriculum modules={modules} />
        </ErrorBoundary>
        <ErrorBoundary>
          <Instructor instructor={instructor} />
        </ErrorBoundary>
        <ErrorBoundary>
          <Pricing pricing={pricing} />
        </ErrorBoundary>
        <HotStone />
        <ErrorBoundary>
          <FAQ faq={faq} />
        </ErrorBoundary>
        <ErrorBoundary>
          <Contact email={siteSettings.email} phone={siteSettings.phone} />
        </ErrorBoundary>
      </main>
      <Footer siteSettings={siteSettings} />
    </div>
  );
}
