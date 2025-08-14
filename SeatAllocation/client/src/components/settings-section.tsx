import { useState, useEffect } from "react";
import { Moon, Sun, Bell, Clock, Save } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export default function SettingsSection() {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [notifications, setNotifications] = useState({
    approvals: true,
    alerts: true,
    recos: true,
    predictions: false
  });
  const [refreshInterval, setRefreshInterval] = useState("30s");

  useEffect(() => {
    // Load settings from localStorage
    const savedSettings = localStorage.getItem('dashboardSettings');
    if (savedSettings) {
      const settings = JSON.parse(savedSettings);
      setIsDarkMode(settings.isDarkMode || false);
      setNotifications(settings.notifications || notifications);
      setRefreshInterval(settings.refreshInterval || "30s");
    }
  }, []);

  const handleSaveChanges = () => {
    const settings = {
      isDarkMode,
      notifications,
      refreshInterval
    };
    localStorage.setItem('dashboardSettings', JSON.stringify(settings));
    
    // Apply theme immediately
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    
    alert('Settings saved successfully!');
  };

  const handleNotificationChange = (key: string, value: boolean) => {
    setNotifications(prev => ({
      ...prev,
      [key]: value
    }));
  };

  return (
    <div className="flex-1 flex flex-col bg-white">
      {/* Header */}
      <div className="flex justify-between items-center p-6 border-b border-gray-200">
        <h1 className="text-xl font-semibold text-gray-900">Settings</h1>
      </div>

      {/* Settings Content */}
      <div className="flex-1 overflow-y-auto px-6 py-6">
        <div className="max-w-2xl space-y-8">
          
          {/* Theme Settings */}
          <div className="bg-gray-50 rounded-lg p-6">
            <h2 className="text-lg font-medium text-gray-800 mb-4 flex items-center">
              {isDarkMode ? <Moon className="w-5 h-5 mr-2" /> : <Sun className="w-5 h-5 mr-2" />}
              Theme Settings
            </h2>
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-gray-700">Dark Mode</p>
                <p className="text-sm text-gray-500">Switch between light and dark theme</p>
              </div>
              <Switch
                checked={isDarkMode}
                onCheckedChange={setIsDarkMode}
                className="data-[state=checked]:bg-blue-600"
              />
            </div>
          </div>

          {/* Notification Preferences */}
          <div className="bg-gray-50 rounded-lg p-6">
            <h2 className="text-lg font-medium text-gray-800 mb-4 flex items-center">
              <Bell className="w-5 h-5 mr-2" />
              Notification Preferences
            </h2>
            <div className="space-y-4">
              {Object.entries(notifications).map(([key, value]) => (
                <div key={key} className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-gray-700 capitalize">{key}</p>
                    <p className="text-sm text-gray-500">
                      Receive notifications for {key.toLowerCase()} updates
                    </p>
                  </div>
                  <Switch
                    checked={value}
                    onCheckedChange={(checked) => handleNotificationChange(key, checked)}
                    className="data-[state=checked]:bg-blue-600"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Data Refresh Interval */}
          <div className="bg-gray-50 rounded-lg p-6">
            <h2 className="text-lg font-medium text-gray-800 mb-4 flex items-center">
              <Clock className="w-5 h-5 mr-2" />
              Data Refresh Interval
            </h2>
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-gray-700">Auto Refresh</p>
                <p className="text-sm text-gray-500">How often to update dashboard data</p>
              </div>
              <Select value={refreshInterval} onValueChange={setRefreshInterval}>
                <SelectTrigger className="w-32">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="5s">5 seconds</SelectItem>
                  <SelectItem value="30s">30 seconds</SelectItem>
                  <SelectItem value="1m">1 minute</SelectItem>
                  <SelectItem value="manual">Manual</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Export Settings */}
          <div className="bg-gray-50 rounded-lg p-6">
            <h2 className="text-lg font-medium text-gray-800 mb-4">Data Export</h2>
            <div className="space-y-3">
              <Button variant="outline" className="w-full justify-start">
                Export Dashboard Data (CSV)
              </Button>
              <Button variant="outline" className="w-full justify-start">
                Export Seating Metrics (Excel)
              </Button>
              <Button variant="outline" className="w-full justify-start">
                Export Report Settings (JSON)
              </Button>
            </div>
          </div>

          {/* Save Button */}
          <div className="flex justify-end pt-4">
            <Button 
              onClick={handleSaveChanges}
              className="bg-blue-500 hover:bg-blue-600 text-white px-8"
            >
              <Save className="w-4 h-4 mr-2" />
              Save Changes
            </Button>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="px-6 py-3 border-t border-gray-200 text-xs text-gray-500">
        © 2025 Operation Command Center. All rights reserved.
      </div>
    </div>
  );
}