import { 
  CheckCircle, 
  AlertTriangle, 
  Lightbulb, 
  LayoutDashboard, 
  TrendingUp, 
  Settings,
  Target
} from "lucide-react";

interface SidebarProps {
  activeSection: string;
  onSectionChange: (section: string) => void;
  badgeCounts: Record<string, number>;
}

export default function Sidebar({ activeSection, onSectionChange, badgeCounts }: SidebarProps) {
  const navigationItems = [
    { icon: CheckCircle, label: "Approval", badge: badgeCounts?.approvals || 3, section: "approvals" },
    { icon: AlertTriangle, label: "Alerts", badge: badgeCounts?.alerts || 4, section: "alerts" },
    { icon: Lightbulb, label: "Recos", badge: badgeCounts?.recos || 7, section: "recos" },
    { icon: LayoutDashboard, label: "Dashboard", badge: null, section: "dashboard" },
    { icon: TrendingUp, label: "Predictions", badge: null, section: "predictions" },
    { icon: Settings, label: "Setting", badge: null, section: "settings" },
  ];

  return (
    <div className="w-60 sidebar-gradient flex flex-col">
      {/* Logo Section */}
      <div className="p-4 flex items-center">
        <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
          <Target className="w-4 h-4 text-primary-blue" />
        </div>
      </div>

      {/* Navigation Items */}
      <nav className="flex-1 px-2">
        {navigationItems.map((item, index) => {
          const Icon = item.icon;
          return (
            <div key={index} className="mb-1">
              <div 
                className={`flex items-center px-3 py-3 rounded-lg text-white cursor-pointer transition-colors duration-200 ${
                  activeSection === item.section 
                    ? 'bg-blue-500' 
                    : 'hover-highlight'
                }`}
                onClick={() => onSectionChange(item.section)}
              >
                <div className="relative">
                  <Icon className="w-5 h-5 mr-3" />
                  {item.badge && (
                    <span className="absolute -top-1 -right-1 bg-orange-badge text-xs w-4 h-4 rounded-full flex items-center justify-center text-white font-semibold">
                      {item.badge}
                    </span>
                  )}
                </div>
                <span className="text-sm font-medium">{item.label}</span>
              </div>
            </div>
          );
        })}
      </nav>
    </div>
  );
}
