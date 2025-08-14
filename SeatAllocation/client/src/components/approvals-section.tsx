import { useState } from "react";
import { Check, X, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";

interface Approval {
  id: string;
  requester: string;
  requestType: string;
  description: string;
  status: string;
}

interface ApprovalsSectionProps {
  onBadgeCountChange: (change: number) => void;
}

export default function ApprovalsSection({ onBadgeCountChange }: ApprovalsSectionProps) {
  const [approvals, setApprovals] = useState<Approval[]>([
    {
      id: "1",
      requester: "Amit Kumar",
      requestType: "Seat Reservation",
      description: "Request for permanent desk allocation - Floor 3, Zone A",
      status: "Pending"
    },
    {
      id: "2",
      requester: "Priya Sharma",
      requestType: "Space Modification",
      description: "Convert 4 desks to collaborative space in Engineering wing",
      status: "Pending"
    },
    {
      id: "3",
      requester: "Rajesh Patel",
      requestType: "Hot Desk Access",
      description: "Access to hot desk area for visiting team members (5 people)",
      status: "Pending"
    }
  ]);

  const [removingIds, setRemovingIds] = useState<Set<string>>(new Set());

  const handleAction = async (id: string, action: 'approve' | 'reject') => {
    // First update status
    setApprovals(prev => prev.map(approval => 
      approval.id === id 
        ? { ...approval, status: action === 'approve' ? 'Approved' : 'Rejected' }
        : approval
    ));

    // Add fade animation
    setRemovingIds(prev => new Set(prev).add(id));
    
    // After animation, remove from list and update badge count
    setTimeout(() => {
      setApprovals(prev => prev.filter(approval => approval.id !== id));
      setRemovingIds(prev => {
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
        <h1 className="text-xl font-semibold text-gray-900">Approvals</h1>
      </div>

      {/* Table */}
      <div className="flex-1 overflow-y-auto px-6 py-4">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-200">
              <th className="text-left py-3 px-4 font-medium text-gray-700">Requester</th>
              <th className="text-left py-3 px-4 font-medium text-gray-700">Request Type</th>
              <th className="text-left py-3 px-4 font-medium text-gray-700">Description</th>
              <th className="text-left py-3 px-4 font-medium text-gray-700">Status</th>
              <th className="text-center py-3 px-4 font-medium text-gray-700">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {approvals.map((approval) => (
              <tr 
                key={approval.id} 
                className={`hover:bg-table-hover transition-all duration-300 ${
                  removingIds.has(approval.id) ? 'opacity-0 transform scale-95' : ''
                }`}
              >
                <td className="py-4 px-4 text-sm text-gray-900">{approval.requester}</td>
                <td className="py-4 px-4 text-sm text-gray-900">{approval.requestType}</td>
                <td className="py-4 px-4 text-sm text-gray-600">{approval.description}</td>
                <td className="py-4 px-4">
                  <div className="flex items-center space-x-2">
                    {approval.status === 'Pending' && (
                      <>
                        <Clock className="w-4 h-4 text-orange-500" />
                        <span className="text-sm text-orange-600">Pending</span>
                      </>
                    )}
                    {approval.status === 'Approved' && (
                      <>
                        <Check className="w-4 h-4 text-green-500" />
                        <span className="text-sm text-green-600">Approved</span>
                      </>
                    )}
                    {approval.status === 'Rejected' && (
                      <>
                        <X className="w-4 h-4 text-red-500" />
                        <span className="text-sm text-red-600">Rejected</span>
                      </>
                    )}
                  </div>
                </td>
                <td className="py-4 px-4">
                  {approval.status === 'Pending' && (
                    <div className="flex space-x-2 justify-center">
                      <Button
                        size="sm"
                        className="bg-green-500 hover:bg-green-600 text-white"
                        onClick={() => handleAction(approval.id, 'approve')}
                      >
                        <Check className="w-4 h-4" />
                      </Button>
                      <Button
                        size="sm"
                        variant="destructive"
                        onClick={() => handleAction(approval.id, 'reject')}
                      >
                        <X className="w-4 h-4" />
                      </Button>
                    </div>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        
        {approvals.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500">No pending approvals</p>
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