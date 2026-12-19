import Workspace from "../App";
import { ErrorBoundary } from "./ErrorBoundary";
import { Header } from "../components/layout/Header";
import { Footer } from "../components/layout/Footer";
import { Hero } from "../components/sections/Hero";
import { FeaturesGrid } from "../components/sections/FeaturesGrid";
import { BotConnectSection } from "../components/sections/BotConnectSection";

export default function App() {
  return <div className="min-h-[100dvh] min-w-0 overflow-x-hidden bg-[var(--bg)] text-[var(--text)]">
    <Header />
    <Hero />
    <section aria-label="VORTEX AI workspace"><ErrorBoundary><Workspace /></ErrorBoundary></section>
    <FeaturesGrid />
    <BotConnectSection />
    <Footer />
  </div>;
}
