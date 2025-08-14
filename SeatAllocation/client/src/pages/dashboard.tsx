import { useState } from "react";
import Sidebar from "@/components/sidebar";
import DashboardTable from "@/components/dashboard-table";
import ApprovalsSection from "@/components/approvals-section";
import AlertsSection from "@/components/alerts-section";
import RecosSection from "@/components/recos-section";
import PredictionsSection from "@/components/predictions-section";
import SettingsSection from "@/components/settings-section";
import Chatbot from "@/components/chatbot";

export default function Dashboard() {
  const [activeSection, setActiveSection] = useState("settings");
  const [badgeCounts, setBadgeCounts] = useState({
    approvals: 3,
    alerts: 4,
    recos: 7
  });

  const handleBadgeCountChange = (section: string, change: number) => {
    setBadgeCounts(prev => ({
      ...prev,
      [section]: Math.max(0, (prev[section] || 0) + change)
    }));
  };

  const renderMainContent = () => {
    switch (activeSection) {
      case "approvals":
        return <ApprovalsSection onBadgeCountChange={(change) => handleBadgeCountChange("approvals", change)} />;
      case "alerts":
        return <AlertsSection onBadgeCountChange={(change) => handleBadgeCountChange("alerts", change)} />;
      case "recos":
        return <RecosSection onBadgeCountChange={(change) => handleBadgeCountChange("recos", change)} />;
      case "predictions":
        return <PredictionsSection />;
      case "dashboard":
        return <DashboardTable />;
      case "settings":
        return <SettingsSection />;
      default:
        return <DashboardTable />;
    }
  };

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar 
        activeSection={activeSection}
        onSectionChange={setActiveSection}
        badgeCounts={badgeCounts}
      />
      {renderMainContent()}
      <Chatbot />
    </div>
  );
}
