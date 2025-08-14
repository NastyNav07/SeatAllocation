import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Eye, ChevronDown, Target, AlertTriangle } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import TargetAudienceModal from "./target-audience-modal";
import TargetAudienceActions from "./target-audience-actions";
import type { SeatingMetric } from "@shared/schema";

export default function DashboardTable() {
  const queryClient = useQueryClient();
  const [selectedMetric, setSelectedMetric] = useState<SeatingMetric | null>(null);
  const [showTargetAudienceActions, setShowTargetAudienceActions] = useState(false);
  const [showOrgActions, setShowOrgActions] = useState(false);
  const [showVerticalActions, setShowVerticalActions] = useState(false);
  const [showAccountActions, setShowAccountActions] = useState(false);

  const { data: metrics = [], isLoading } = useQuery<SeatingMetric[]>({
    queryKey: ["/api/seating-metrics"],
  });

  const updateMetricMutation = useMutation({
    mutationFn: async ({ id, data }: { id: string; data: Partial<SeatingMetric> }) => {
      const response = await fetch(`/api/seating-metrics/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!response.ok) throw new Error("Failed to update metric");
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/seating-metrics"] });
    },
  });

  const handleFrequencyChange = (metricId: string, frequency: string) => {
    updateMetricMutation.mutate({ id: metricId, data: { frequency } });
  };

  if (isLoading) {
    return (
      <div className="flex-1 flex items-center justify-center bg-white">
        <div className="text-gray-500">Loading...</div>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col bg-white">
      {/* Header */}
      <div className="flex justify-between items-center p-6 border-b border-gray-200">
        <h1 className="text-xl font-semibold text-gray-900">Seat Allocation Dashboard</h1>
        <div className="flex items-center space-x-4">
          <Button
            variant="outline"
            className="flex items-center space-x-2 px-4 py-2 border-gray-300 hover:bg-gray-50"
          >
            <AlertTriangle className="w-4 h-4 text-orange-500" />
            <span className="text-sm font-medium">Threshold</span>
          </Button>
          <Button
            variant="outline"
            className="flex items-center space-x-2 px-4 py-2 border-gray-300 hover:bg-gray-50"
            onClick={() => setShowTargetAudienceActions(!showTargetAudienceActions)}
          >
            <Target className="w-4 h-4 text-blue-500" />
            <span className="text-sm font-medium">Target Audience</span>
            <ChevronDown className="w-4 h-4 text-gray-400" />
          </Button>
        </div>
      </div>

      {/* Target Audience Actions Modal */}
      {showTargetAudienceActions && (
        <TargetAudienceActions
          isOpen={showTargetAudienceActions}
          onClose={() => setShowTargetAudienceActions(false)}
        />
      )}

      {/* Main Table */}
      <div className="flex-1 overflow-y-auto px-6 py-4">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-200">
              <th className="text-left py-3 px-4 font-medium text-gray-700">Metrics</th>
              <th className="text-left py-3 px-4 font-medium text-gray-700">Frequency</th>
              <th className="text-left py-3 px-4 font-medium text-gray-700">Threshold</th>
              <th className="text-left py-3 px-4 font-medium text-gray-700">Target Audience</th>
              <th className="text-center py-3 px-4 font-medium text-gray-700">Organization</th>
              <th className="text-center py-3 px-4 font-medium text-gray-700">Vertical</th>
              <th className="text-center py-3 px-4 font-medium text-gray-700">Account</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {metrics.map((metric) => (
              <tr key={metric.id} className="hover:bg-table-hover">
                <td className="py-4 px-4 text-sm text-gray-900">{metric.metric}</td>
                <td className="py-4 px-4">
                  <Select 
                    value={metric.frequency} 
                    onValueChange={(value) => handleFrequencyChange(metric.id, value)}
                  >
                    <SelectTrigger className="w-32">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Daily">Daily</SelectItem>
                      <SelectItem value="Weekly">Weekly</SelectItem>
                      <SelectItem value="Monthly">Monthly</SelectItem>
                    </SelectContent>
                  </Select>
                </td>
                <td className="py-4 px-4">
                  <div className="flex items-center space-x-2">
                    <span className="text-sm text-gray-900">{metric.threshold}</span>
                    <Eye className="w-4 h-4 text-gray-400 cursor-pointer hover:text-gray-600" />
                  </div>
                </td>
                <td className="py-4 px-4">
                  <div className="relative">
                    <Eye 
                      className="w-4 h-4 text-blue-500 cursor-pointer"
                      onClick={() => setSelectedMetric(metric)}
                    />
                  </div>
                </td>
                <td className="py-4 px-4 text-center">
                  {metric.organizationMembers > 0 ? (
                    <Eye 
                      className="w-4 h-4 text-blue-500 cursor-pointer mx-auto hover:text-blue-700" 
                      onClick={() => setShowOrgActions(true)}
                    />
                  ) : (
                    <span className="text-sm text-gray-400">NA</span>
                  )}
                </td>
                <td className="py-4 px-4 text-center">
                  {metric.verticalMembers > 0 ? (
                    <Eye 
                      className="w-4 h-4 text-blue-500 cursor-pointer mx-auto hover:text-blue-700" 
                      onClick={() => setShowVerticalActions(true)}
                    />
                  ) : (
                    <span className="text-sm text-gray-400">NA</span>
                  )}
                </td>
                <td className="py-4 px-4 text-center">
                  {metric.accountMembers > 0 ? (
                    <Eye 
                      className="w-4 h-4 text-blue-500 cursor-pointer mx-auto hover:text-blue-700" 
                      onClick={() => setShowAccountActions(true)}
                    />
                  ) : (
                    <span className="text-sm text-gray-400">NA</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Footer */}
      <div className="px-6 py-3 border-t border-gray-200 text-xs text-gray-500">
        © 2025 Operation Command Center. All rights reserved.
      </div>

      {/* Target Audience Actions Modal */}
      {showTargetAudienceActions && (
        <TargetAudienceActions
          isOpen={showTargetAudienceActions}
          onClose={() => setShowTargetAudienceActions(false)}
        />
      )}

      {/* Organization Actions Modal */}
      {showOrgActions && (
        <TargetAudienceActions
          isOpen={showOrgActions}
          onClose={() => setShowOrgActions(false)}
        />
      )}

      {/* Vertical Actions Modal */}
      {showVerticalActions && (
        <TargetAudienceActions
          isOpen={showVerticalActions}
          onClose={() => setShowVerticalActions(false)}
        />
      )}

      {/* Account Actions Modal */}
      {showAccountActions && (
        <TargetAudienceActions
          isOpen={showAccountActions}
          onClose={() => setShowAccountActions(false)}
        />
      )}

      {/* Target Audience Modal */}
      {selectedMetric && (
        <TargetAudienceModal 
          metric={selectedMetric} 
          onClose={() => setSelectedMetric(null)} 
        />
      )}
    </div>
  );
}
