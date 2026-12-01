import { ErrorBoundary } from "./components/ui/ErrorBoundary";
import { ToastProvider } from "./context/ToastContext";
import { CalculatorProvider } from "./context/CalculatorContext";
import { Header } from "./components/layout/Header";
import { Hero } from "./components/layout/Hero";
import { CalculatorSection } from "./components/calculator/CalculatorSection";
import { InsightsSection } from "./components/insights/InsightsSection";
import { ScheduleSection } from "./components/schedule/ScheduleSection";
import { RecentSection } from "./components/saved/RecentSection";
import { AboutSection } from "./components/about/AboutSection";
import { Footer } from "./components/layout/Footer";

export default function App() {
  return (
    <ErrorBoundary>
      <ToastProvider>
        <CalculatorProvider>
          <div id="top" className="min-h-screen bg-canvas">
            <Header />
            <main>
              <Hero />
              <CalculatorSection />
              <InsightsSection />
              <ScheduleSection />
              <RecentSection />
              <AboutSection />
            </main>
            <Footer />
          </div>
        </CalculatorProvider>
      </ToastProvider>
    </ErrorBoundary>
  );
}
