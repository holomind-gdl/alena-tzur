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

// Контент страницы хранится в src/lib/data.ts — компоненты берут его по умолчанию.
export default function Home() {
  return (
    <div id="top">
      <Navbar />
      <main id="main-content">
        <ErrorBoundary>
          <Hero />
        </ErrorBoundary>
        <ErrorBoundary>
          <Modules />
        </ErrorBoundary>
        <ErrorBoundary>
          <Curriculum />
        </ErrorBoundary>
        <ErrorBoundary>
          <Instructor />
        </ErrorBoundary>
        <ErrorBoundary>
          <Pricing />
        </ErrorBoundary>
        <HotStone />
        <ErrorBoundary>
          <FAQ />
        </ErrorBoundary>
        <ErrorBoundary>
          <Contact />
        </ErrorBoundary>
      </main>
      <Footer />
    </div>
  );
}
