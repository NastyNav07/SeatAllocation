import { useState } from "react";
import { Info, TrendingUp, Calendar, X, Download } from "lucide-react";
import { Button } from "@/components/ui/button";

interface Prediction {
  id: string;
  metric: string;
  predictedValue: string;
  confidence: number;
  date: string;
  trend: string;
  historicalData?: number[];
}

interface PredictionModalProps {
  prediction: Prediction;
  onClose: () => void;
}

function PredictionModal({ prediction, onClose }: PredictionModalProps) {
  const getConfidenceColor = (confidence: number) => {
    if (confidence >= 80) return "text-green-600";
    if (confidence >= 60) return "text-yellow-600";
    return "text-red-600";
  };

  const getConfidenceLabel = (confidence: number) => {
    if (confidence >= 80) return "High";
    if (confidence >= 60) return "Medium";
    return "Low";
  };

  const handleExportCSV = () => {
    const csvData = `Date,Actual,Predicted\n` +
      `2025-01-01,75,${prediction.predictedValue}\n` +
      `2025-01-02,78,${prediction.predictedValue}\n` +
      `2025-01-03,82,${prediction.predictedValue}\n`;
    
    const blob = new Blob([csvData], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.style.display = 'none';
    a.href = url;
    a.download = `${prediction.metric.replace(/\s+/g, '_')}_prediction.csv`;
    document.body.appendChild(a);
    a.click();
    window.URL.revokeObjectURL(url);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50" onClick={onClose}>
      <div className="bg-white rounded-lg p-6 max-w-2xl w-full mx-4 max-h-[80vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-lg font-semibold text-gray-900">Prediction Details</h3>
          <Button variant="ghost" size="sm" onClick={onClose}>
            <X className="w-4 h-4" />
          </Button>
        </div>
        
        {/* Metric Info */}
        <div className="mb-6 p-4 bg-blue-50 rounded-lg">
          <h4 className="text-base font-medium text-blue-900 mb-2">{prediction.metric}</h4>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-gray-600">Predicted Value</p>
              <p className="text-2xl font-bold text-blue-600">{prediction.predictedValue}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Confidence Level</p>
              <p className={`text-lg font-semibold ${getConfidenceColor(prediction.confidence)}`}>
                {prediction.confidence}% - {getConfidenceLabel(prediction.confidence)}
              </p>
            </div>
          </div>
        </div>

        {/* Trend Chart Simulation */}
        <div className="mb-6">
          <h4 className="text-base font-medium text-gray-800 mb-3">Historical Trend (Last 30 Days)</h4>
          <div className="bg-gray-50 rounded-lg p-4 h-48 flex items-center justify-center">
            <div className="text-center">
              <TrendingUp className="w-12 h-12 text-blue-500 mx-auto mb-2" />
              <p className="text-sm text-gray-600">Interactive chart would be displayed here</p>
              <p className="text-xs text-gray-500">Showing historical data and prediction trend</p>
            </div>
          </div>
        </div>

        {/* Explanation */}
        <div className="mb-6">
          <h4 className="text-base font-medium text-gray-800 mb-2">Analysis</h4>
          <p className="text-sm text-gray-600 leading-relaxed">
            Based on recent occupancy data and utilization patterns, {prediction.metric.toLowerCase()} is expected to 
            {prediction.trend === 'increasing' ? ' increase' : ' decrease'} over the next period. 
            This prediction considers factors such as seasonal variations, booking patterns, and historical trends. 
            The {getConfidenceLabel(prediction.confidence).toLowerCase()} confidence level indicates 
            {prediction.confidence >= 80 ? ' strong reliability' : prediction.confidence >= 60 ? ' moderate reliability' : ' limited reliability'} 
            in this forecast.
          </p>
        </div>

        {/* Export Button */}
        <div className="flex justify-end">
          <Button 
            onClick={handleExportCSV}
            className="bg-blue-500 hover:bg-blue-600 text-white"
          >
            <Download className="w-4 h-4 mr-2" />
            Export CSV
          </Button>
        </div>
      </div>
    </div>
  );
}

export default function PredictionsSection() {
  const [predictions] = useState<Prediction[]>([
    {
      id: "1",
      metric: "Floor 1 Utilization Rate",
      predictedValue: "87%",
      confidence: 92,
      date: "15/08/2025",
      trend: "increasing"
    },
    {
      id: "2",
      metric: "Hot Desk Demand",
      predictedValue: "156 seats",
      confidence: 84,
      date: "20/08/2025", 
      trend: "increasing"
    },
    {
      id: "3",
      metric: "Meeting Room Occupancy",
      predictedValue: "78%",
      confidence: 76,
      date: "18/08/2025",
      trend: "decreasing"
    },
    {
      id: "4",
      metric: "Cafeteria Peak Usage",
      predictedValue: "245 people",
      confidence: 89,
      date: "22/08/2025",
      trend: "increasing"
    },
    {
      id: "5",
      metric: "Parking Space Demand",
      predictedValue: "67%",
      confidence: 71,
      date: "25/08/2025",
      trend: "decreasing"
    }
  ]);

  const [selectedPrediction, setSelectedPrediction] = useState<Prediction | null>(null);

  const getConfidenceColor = (confidence: number) => {
    if (confidence >= 80) return "text-green-600 bg-green-50";
    if (confidence >= 60) return "text-yellow-600 bg-yellow-50";
    return "text-red-600 bg-red-50";
  };

  const getTrendIcon = (trend: string) => {
    return trend === 'increasing' ? 
      <TrendingUp className="w-4 h-4 text-green-500" /> : 
      <TrendingUp className="w-4 h-4 text-red-500 transform rotate-180" />;
  };

  return (
    <div className="flex-1 flex flex-col bg-white">
      {/* Header */}
      <div className="flex justify-between items-center p-6 border-b border-gray-200">
        <h1 className="text-xl font-semibold text-gray-900">Predictions</h1>
      </div>

      {/* Table */}
      <div className="flex-1 overflow-y-auto px-6 py-4">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-200">
              <th className="text-left py-3 px-4 font-medium text-gray-700">Metric</th>
              <th className="text-center py-3 px-4 font-medium text-gray-700">Predicted Value</th>
              <th className="text-center py-3 px-4 font-medium text-gray-700">Confidence %</th>
              <th className="text-left py-3 px-4 font-medium text-gray-700">Date</th>
              <th className="text-center py-3 px-4 font-medium text-gray-700">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {predictions.map((prediction) => (
              <tr key={prediction.id} className="hover:bg-table-hover">
                <td className="py-4 px-4">
                  <div className="flex items-center space-x-2">
                    {getTrendIcon(prediction.trend)}
                    <span className="text-sm text-gray-900">{prediction.metric}</span>
                  </div>
                </td>
                <td className="py-4 px-4 text-center">
                  <span className="text-sm font-medium text-gray-900">{prediction.predictedValue}</span>
                </td>
                <td className="py-4 px-4 text-center">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getConfidenceColor(prediction.confidence)}`}>
                    {prediction.confidence}%
                  </span>
                </td>
                <td className="py-4 px-4">
                  <div className="flex items-center space-x-2">
                    <Calendar className="w-4 h-4 text-gray-400" />
                    <span className="text-sm text-gray-600">{prediction.date}</span>
                  </div>
                </td>
                <td className="py-4 px-4 text-center">
                  <Button
                    size="sm"
                    variant="outline"
                    className="text-blue-600 border-blue-200 hover:bg-blue-50"
                    onClick={() => setSelectedPrediction(prediction)}
                  >
                    <Info className="w-4 h-4 mr-1" />
                    View Details
                  </Button>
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

      {/* Prediction Modal */}
      {selectedPrediction && (
        <PredictionModal 
          prediction={selectedPrediction} 
          onClose={() => setSelectedPrediction(null)} 
        />
      )}
    </div>
  );
}