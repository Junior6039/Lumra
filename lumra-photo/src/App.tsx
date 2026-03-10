import { useState } from "react";
import BottomNav, { type NavTab } from "./components/BottomNav";
import HomePage from "./pages/HomePage";
import AnalyzePage from "./pages/AnalyzePage";
import PortfolioPage from "./pages/PortfolioPage";
import LearnPage from "./pages/LearnPage";
import PlanPage from "./pages/PlanPage";
import { Toaster } from "@/components/ui/toaster";

export default function App() {
  const [activeTab, setActiveTab] = useState<NavTab>("home");

  const renderPage = () => {
    switch (activeTab) {
      case "home": return <HomePage />;
      case "analyze": return <AnalyzePage />;
      case "portfolio": return <PortfolioPage />;
      case "learn": return <LearnPage />;
      case "plan": return <PlanPage />;
      default: return <HomePage />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <div
        className="relative bg-background overflow-hidden shadow-2xl"
        style={{ width: 390, height: 844 }}
      >
        <div className="overflow-y-auto overflow-x-hidden" style={{ height: "calc(100% - 64px)" }}>
          {renderPage()}
        </div>
        <BottomNav activeTab={activeTab} onTabChange={setActiveTab} />
      </div>
      <Toaster />
    </div>
  );
}
