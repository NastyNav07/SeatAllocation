import { useState } from "react";
import { Check, X, Lightbulb, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";

interface Recommendation {
  id: string;
  recommendation: string;
  impact: string;
  confidence: number;
  status: string;
  appliedAt?: string;
}

interface RecosSectionProps {
  onBadgeCountChange: (change: number) => void;
}

export default function RecosSection({ onBadgeCountChange }: RecosSectionProps) {
  const [activeRecos, setActiveRecos] = useState<Recommendation[]>([
    {
      id: "1",
      recommendation: "Convert 8 underutilized desks in Zone B to collaborative spaces",
      impact: "Increase space efficiency by 23% and reduce costs by ₹15,000/month",
      confidence: 92,
      status: "Active"
    },
    {
      id: "2",
      recommendation: "Implement dynamic hot desk allocation for remote-hybrid teams",
      impact: "Optimize seat usage by 35% and accommodate 20% more employees",
      confidence: 87,
      status: "Active"
    },
    {
      id: "3",
      recommendation: "Relocate finance team to Floor 2 for better collaboration",
      impact: "Improve team productivity by 18% and reduce meeting room usage",
      confidence: 78,
      status: "Active"
    },
    {
      id: "4",
      recommendation: "Install smart sensors in meeting rooms for occupancy tracking",
      impact: "Reduce booking conflicts by 45% and improve space utilization",
      confidence: 95,
      status: "Active"
    },
    {
      id: "5",
      recommendation: "Create dedicated phone booth spaces on each floor",
      impact: "Reduce noise complaints by 60% and improve focus areas",
      confidence: 83,
      status: "Active"
    },
    {
      id: "6",
      recommendation: "Implement staggered lunch breaks to optimize cafeteria seating",
      impact: "Reduce cafeteria overcrowding by 40% during peak hours",
      confidence: 89,
      status: "Active"
    },
    {
      id: "7",
      recommendation: "Convert unused storage room to wellness/quiet space",
      impact: "Improve employee satisfaction by 25% and reduce stress levels",
      confidence: 74,
      status: "Active"
    }
  ]);

  const [historyRecos, setHistoryRecos] = useState<Recommendation[]>([]);
  const [fadingOutIds, setFadingOutIds] = useState<Set<string>>(new Set());

  const handleApply = async (id: string) => {
    const reco = activeRecos.find(r => r.id === id);
    if (!reco) return;

    // Move to history with applied status
    const appliedReco = { 
      ...reco, 
      status: "Applied",
      appliedAt: new Date().toLocaleDateString()
    };
    
    setHistoryRecos(prev => [appliedReco, ...prev]);
    
    // Remove from active with fade
    setFadingOutIds(prev => new Set(prev).add(id));
    
    setTimeout(() => {
      setActiveRecos(prev => prev.filter(r => r.id !== id));
      setFadingOutIds(prev => {
        const newSet = new Set(prev);
        newSet.delete(id);
        return newSet;
      });
      onBadgeCountChange(-1);
    }, 300);
  };

  const handleDismiss = async (id: string) => {
    setFadingOutIds(prev => new Set(prev).add(id));
    
    setTimeout(() => {
      setActiveRecos(prev => prev.filter(r => r.id !== id));
      setFadingOutIds(prev => {
        const newSet = new Set(prev);
        newSet.delete(id);
        return newSet;
      });
      onBadgeCountChange(-1);
    }, 300);
  };

  const getConfidenceColor = (confidence: number) => {
    if (confidence >= 80) return "text-green-600 bg-green-50";
    if (confidence >= 60) return "text-yellow-600 bg-yellow-50";
    return "text-red-600 bg-red-50";
  };

  const getImpactIcon = (impact: string) => {
    if (impact.includes("cost") || impact.includes("₹")) {
      return <TrendingUp className="w-4 h-4 text-green-500" />;
    }
    return <Lightbulb className="w-4 h-4 text-blue-500" />;
  };

  return (
    <div className="flex-1 flex flex-col bg-white">
      {/* Header */}
      <div className="flex justify-between items-center p-6 border-b border-gray-200">
        <h1 className="text-xl font-semibold text-gray-900">Recommendations</h1>
      </div>

      {/* Active Recommendations */}
      <div className="flex-1 overflow-y-auto px-6 py-4">
        <h2 className="text-lg font-medium text-gray-800 mb-4">Active Recommendations</h2>
        
        <table className="w-full mb-8">
          <thead>
            <tr className="border-b border-gray-200">
              <th className="text-left py-3 px-4 font-medium text-gray-700">Recommendation</th>
              <th className="text-left py-3 px-4 font-medium text-gray-700">Impact</th>
              <th className="text-center py-3 px-4 font-medium text-gray-700">Confidence %</th>
              <th className="text-center py-3 px-4 font-medium text-gray-700">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {activeRecos.map((reco) => (
              <tr 
                key={reco.id} 
                className={`hover:bg-table-hover transition-all duration-300 ${
                  fadingOutIds.has(reco.id) ? 'opacity-0 transform scale-95' : ''
                }`}
              >
                <td className="py-4 px-4">
                  <div className="flex items-start space-x-2">
                    <Lightbulb className="w-4 h-4 text-yellow-500 mt-0.5 flex-shrink-0" />
                    <span className="text-sm text-gray-900">{reco.recommendation}</span>
                  </div>
                </td>
                <td className="py-4 px-4">
                  <div className="flex items-start space-x-2">
                    {getImpactIcon(reco.impact)}
                    <span className="text-sm text-gray-600">{reco.impact}</span>
                  </div>
                </td>
                <td className="py-4 px-4 text-center">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getConfidenceColor(reco.confidence)}`}>
                    {reco.confidence}%
                  </span>
                </td>
                <td className="py-4 px-4">
                  <div className="flex space-x-2 justify-center">
                    <Button
                      size="sm"
                      className="bg-green-500 hover:bg-green-600 text-white"
                      onClick={() => handleApply(reco.id)}
                    >
                      <Check className="w-4 h-4 mr-1" />
                      Apply
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      className="text-gray-600 border-gray-200 hover:bg-gray-50"
                      onClick={() => handleDismiss(reco.id)}
                    >
                      <X className="w-4 h-4 mr-1" />
                      Dismiss
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {activeRecos.length === 0 && (
          <div className="text-center py-8">
            <p className="text-gray-500">No active recommendations</p>
          </div>
        )}

        {/* History Section */}
        {historyRecos.length > 0 && (
          <>
            <h2 className="text-lg font-medium text-gray-800 mb-4 mt-8">History</h2>
            <div className="bg-gray-50 rounded-lg p-4">
              {historyRecos.map((reco) => (
                <div key={reco.id} className="flex items-center justify-between py-3 border-b border-gray-200 last:border-b-0">
                  <div className="flex items-center space-x-3">
                    <Check className="w-4 h-4 text-green-500" />
                    <div>
                      <p className="text-sm font-medium text-gray-900">{reco.recommendation}</p>
                      <p className="text-xs text-gray-500">Applied on {reco.appliedAt}</p>
                    </div>
                  </div>
                  <span className="text-xs text-green-600 bg-green-100 px-2 py-1 rounded-full">Applied</span>
                </div>
              ))}
            </div>
          </>
        )}
      </div>

      {/* Footer */}
      <div className="px-6 py-3 border-t border-gray-200 text-xs text-gray-500">
        © 2025 Operation Command Center. All rights reserved.
      </div>
    </div>
  );
}