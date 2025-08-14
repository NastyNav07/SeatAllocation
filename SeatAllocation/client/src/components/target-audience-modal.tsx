import { CheckCircle, X } from "lucide-react";
import { Button } from "@/components/ui/button";

interface TargetAudienceModalProps {
  metric: {
    id: string;
    metric: string;
    organizationMembers: number;
    verticalMembers: number;
    accountMembers: number;
  };
  onClose: () => void;
}

export default function TargetAudienceModal({ metric, onClose }: TargetAudienceModalProps) {
  const organizationLevel = [
    {
      name: "Raghav Mehta",
      role: "VP, Facility Management",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=32&h=32",
      added: true
    },
    {
      name: "Anita Kapoor", 
      role: "Head of Workplace Strategy",
      image: "https://images.unsplash.com/photo-1494790108755-2616b612245c?ixlib=rb-4.0.3&auto=format&fit=crop&w=32&h=32",
      added: true
    },
    {
      name: "Kunal Sharma",
      role: "Senior Director, Operations", 
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=32&h=32",
      added: true
    },
    {
      name: "Neha Singh",
      role: "Facility Compliance Officer",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=32&h=32",
      added: false
    },
    {
      name: "Manish Desai",
      role: "Senior Admin Lead",
      image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&auto=format&fit=crop&w=32&h=32",
      added: false
    }
  ];

  const verticalLevel = [
    {
      name: "Meera Iyer",
      role: "Director, Resource Planning",
      image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-4.0.3&auto=format&fit=crop&w=32&h=32",
      added: true
    },
    {
      name: "Devansh Bhatia", 
      role: "Senior Manager, Space Optimization",
      image: "https://images.unsplash.com/photo-1519345182560-3f2917c472ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=32&h=32",
      added: true
    },
    {
      name: "Priya Nair",
      role: "Head of Regional Facilities", 
      image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?ixlib=rb-4.0.3&auto=format&fit=crop&w=32&h=32",
      added: true
    },
    {
      name: "Rohit Bansal",
      role: "Workplace Analyst",
      image: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?ixlib=rb-4.0.3&auto=format&fit=crop&w=32&h=32",
      added: false
    },
    {
      name: "Pooja Menon",
      role: "Assistant Operations Manager",
      image: "https://images.unsplash.com/photo-1527980965255-d3b416303d12?ixlib=rb-4.0.3&auto=format&fit=crop&w=32&h=32",
      added: false
    }
  ];

  const accountLevel = [
    {
      name: "Anil Verma",
      role: "Account Director",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&auto=format&fit=crop&w=32&h=32",
      added: true
    },
    {
      name: "Shreya Joshi", 
      role: "Client Workplace Manager",
      image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?ixlib=rb-4.0.3&auto=format&fit=crop&w=32&h=32",
      added: true
    },
    {
      name: "Sandeep Ghosh",
      role: "Operations Lead", 
      image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?ixlib=rb-4.0.3&auto=format&fit=crop&w=32&h=32",
      added: true
    },
    {
      name: "Isha Choudhury",
      role: "Account Executive",
      image: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?ixlib=rb-4.0.3&auto=format&fit=crop&w=32&h=32",
      added: false
    },
    {
      name: "Karan Malik",
      role: "Space Planning Coordinator",
      image: "https://images.unsplash.com/photo-1463453091185-61582044d556?ixlib=rb-4.0.3&auto=format&fit=crop&w=32&h=32",
      added: false
    }
  ];

  // Filter based on member counts for each level
  const orgAdded = organizationLevel.filter(m => m.added).slice(0, metric.organizationMembers);
  const orgNotAdded = organizationLevel.filter(m => !m.added).slice(0, Math.max(0, 5 - metric.organizationMembers));
  
  const vertAdded = verticalLevel.filter(m => m.added).slice(0, metric.verticalMembers);
  const vertNotAdded = verticalLevel.filter(m => !m.added).slice(0, Math.max(0, 5 - metric.verticalMembers));
  
  const accAdded = accountLevel.filter(m => m.added).slice(0, metric.accountMembers);
  const accNotAdded = accountLevel.filter(m => !m.added).slice(0, Math.max(0, 5 - metric.accountMembers));

  const renderMemberSection = (title: string, added: any[], notAdded: any[]) => {
    if (added.length === 0 && notAdded.length === 0) return null;
    
    return (
      <div className="mb-6">
        <h4 className="text-sm font-semibold text-gray-700 mb-3">{title}:</h4>
        
        <div className="space-y-3">
          {added.map((member, index) => (
            <div key={`${title}-added-${index}`} className="flex items-center space-x-3">
              <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
              <img 
                src={member.image} 
                alt={member.name} 
                className="w-8 h-8 rounded-full flex-shrink-0"
              />
              <div>
                <div className="text-sm font-medium text-gray-900">{member.name}</div>
                <div className="text-xs text-gray-500">{member.role}</div>
              </div>
            </div>
          ))}
          
          {notAdded.map((member, index) => (
            <div key={`${title}-notadded-${index}`} className="flex items-center space-x-3">
              <div className="w-5 h-5 border-2 border-gray-300 rounded-full flex-shrink-0" />
              <img 
                src={member.image} 
                alt={member.name} 
                className="w-8 h-8 rounded-full flex-shrink-0"
              />
              <div>
                <div className="text-sm font-medium text-gray-900">{member.name}</div>
                <div className="text-xs text-gray-500">{member.role}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50" onClick={onClose}>
      <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4 max-h-[80vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold text-gray-900">Target Audience Roles</h3>
          <Button variant="ghost" size="sm" onClick={onClose}>
            <X className="w-4 h-4" />
          </Button>
        </div>
        
        <div className="mb-4 p-3 bg-blue-50 rounded-lg">
          <p className="text-sm font-medium text-blue-900">{metric.metric}</p>
        </div>
        
        {renderMemberSection("Organization Level", orgAdded, orgNotAdded)}
        {renderMemberSection("Vertical Level", vertAdded, vertNotAdded)}
        {renderMemberSection("Account Level", accAdded, accNotAdded)}
      </div>
    </div>
  );
}