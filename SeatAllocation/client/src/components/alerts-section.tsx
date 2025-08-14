import { useState } from "react";
import { Eye, Check, AlertTriangle, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";

interface Alert {
  id: string;
  alertType: string;
  details: string;
  date: string;
  isRead: boolean;
  isResolved: boolean;
}

interface AlertsSectionProps {
  onBadgeCountChange: (change: number) => void;
}

export default function AlertsSection({ onBadgeCountChange }: AlertsSectionProps) {
  const [alerts, setAlerts] = useState<Alert[]>([
    {
      id: "1",
      alertType: "High Utilization",
      details: "Floor 2 utilization exceeded 95% threshold - immediate action required",
      date: "12/08/2025",
      isRead: false,
      isResolved: false
    },
    {
      id: "2",
      alertType: "Maintenance Overdue",
      details: "3 seats in Zone C have been under maintenance for over 2 weeks",
      date: "11/08/2025",
      isRead: false,
      isResolved: false
    },
    {
      id: "3",
      alertType: "Reservation Timeout",
      details: "15 seats reserved but unused for more than 7 days - auto-release triggered",
      date: "10/08/2025",
      isRead: false,
      isResolved: false
    },
    {
      id: "4",
      alertType: "Cost Variance",
      details: "Seating cost variance exceeded ±5% threshold for Q3 budget",
      date: "09/08/2025",
      isRead: false,
      isResolved: false
    }
  ]);

  const [slidingOutIds, setSlidingOutIds] = useState<Set<string>>(new Set());

  const handleMarkAsRead = (id: string) => {
    setAlerts(prev => prev.map(alert => 
      alert.id === id ? { ...alert, isRead: true } : alert
    ));
  };

  const handleResolve = async (id: string) => {
    // Add slide-out animation
    setSlidingOutIds(prev => new Set(prev).add(id));
    
    // After animation, remove from list and update badge count
    setTimeout(() => {
      setAlerts(prev => prev.filter(alert => alert.id !== id));
      setSlidingOutIds(prev => {
        const newSet = new Set(prev);
        newSet.delete(id);
        return newSet;
      });
      onBadgeCountChange(-1);
    }, 300);
  };

  return (
    <div className="flex-1 flex flex-col bg-white">
      {/* Header */}
      <div className="flex justify-between items-center p-6 border-b border-gray-200">
        <h1 className="text-xl font-semibold text-gray-900">Alerts</h1>
      </div>

      {/* Table */}
      <div className="flex-1 overflow-y-auto px-6 py-4">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-200">
              <th className="text-left py-3 px-4 font-medium text-gray-700">Alert Type</th>
              <th className="text-left py-3 px-4 font-medium text-gray-700">Details</th>
              <th className="text-left py-3 px-4 font-medium text-gray-700">Date</th>
              <th className="text-center py-3 px-4 font-medium text-gray-700">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {alerts.map((alert) => (
              <tr 
                key={alert.id} 
                className={`hover:bg-table-hover transition-all duration-300 ${
                  slidingOutIds.has(alert.id) ? 'opacity-0 transform -translate-x-full' : ''
                } ${alert.isRead ? '' : 'font-medium'}`}
              >
                <td className="py-4 px-4">
                  <div className="flex items-center space-x-2">
                    <AlertTriangle className="w-4 h-4 text-orange-500" />
                    <span className={`text-sm ${alert.isRead ? 'text-gray-600' : 'text-gray-900'}`}>
                      {alert.alertType}
                    </span>
                  </div>
                </td>
                <td className={`py-4 px-4 text-sm ${alert.isRead ? 'text-gray-600' : 'text-gray-900'}`}>
                  {alert.details}
                </td>
                <td className="py-4 px-4">
                  <div className="flex items-center space-x-2">
                    <Clock className="w-4 h-4 text-gray-400" />
                    <span className={`text-sm ${alert.isRead ? 'text-gray-500' : 'text-gray-700'}`}>
                      {alert.date}
                    </span>
                  </div>
                </td>
                <td className="py-4 px-4">
                  <div className="flex space-x-2 justify-center">
                    {!alert.isRead && (
                      <Button
                        size="sm"
                        variant="outline"
                        className="text-blue-600 border-blue-200 hover:bg-blue-50"
                        onClick={() => handleMarkAsRead(alert.id)}
                      >
                        <Eye className="w-4 h-4 mr-1" />
                        Read
                      </Button>
                    )}
                    <Button
                      size="sm"
                      className="bg-green-500 hover:bg-green-600 text-white"
                      onClick={() => handleResolve(alert.id)}
                    >
                      <Check className="w-4 h-4 mr-1" />
                      Resolve
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        
        {alerts.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500">No active alerts</p>
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="px-6 py-3 border-t border-gray-200 text-xs text-gray-500">
        © 2025 Operation Command Center. All rights reserved.
      </div>
    </div>
  );
}