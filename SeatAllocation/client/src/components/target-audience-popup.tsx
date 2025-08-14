import { CheckCircle } from "lucide-react";

interface TargetAudiencePopupProps {
  organizationMembers: number;
  verticalMembers: number;
  accountMembers: number;
  onMouseEnter: () => void;
  onMouseLeave: () => void;
}

export default function TargetAudiencePopup({ 
  organizationMembers, 
  verticalMembers, 
  accountMembers,
  onMouseEnter,
  onMouseLeave 
}: TargetAudiencePopupProps) {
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
  const orgAdded = organizationLevel.filter(m => m.added).slice(0, organizationMembers);
  const orgNotAdded = organizationLevel.filter(m => !m.added).slice(0, Math.max(0, 5 - organizationMembers));
  
  const vertAdded = verticalLevel.filter(m => m.added).slice(0, verticalMembers);
  const vertNotAdded = verticalLevel.filter(m => !m.added).slice(0, Math.max(0, 5 - verticalMembers));
  
  const accAdded = accountLevel.filter(m => m.added).slice(0, accountMembers);
  const accNotAdded = accountLevel.filter(m => !m.added).slice(0, Math.max(0, 5 - accountMembers));

  const renderMemberSection = (title: string, added: any[], notAdded: any[]) => {
    if (added.length === 0 && notAdded.length === 0) return null;
    
    return (
      <div className="mb-4">
        <h4 className="text-sm font-semibold text-gray-700 mb-2">{title}</h4>
        
        {added.length > 0 && (
          <div className="mb-3">
            <div className="space-y-2">
              {added.map((member, index) => (
                <div key={`${title}-added-${index}`} className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <img 
                      src={member.image} 
                      alt={member.name} 
                      className="w-8 h-8 rounded-full"
                    />
                    <div>
                      <div className="text-sm font-medium text-gray-900">{member.name}</div>
                      <div className="text-xs text-gray-500">{member.role}</div>
                    </div>
                  </div>
                  <CheckCircle className="w-4 h-4 text-green-500" />
                </div>
              ))}
            </div>
          </div>
        )}
        
        {notAdded.length > 0 && (
          <div className="space-y-2">
            {notAdded.map((member, index) => (
              <div key={`${title}-notadded-${index}`} className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <img 
                    src={member.image} 
                    alt={member.name} 
                    className="w-8 h-8 rounded-full"
                  />
                  <div>
                    <div className="text-sm font-medium text-gray-900">{member.name}</div>
                    <div className="text-xs text-gray-500">{member.role}</div>
                  </div>
                </div>
                <div className="w-4 h-4 border-2 border-gray-300 rounded-full" />
              </div>
            ))}
          </div>
        )}
      </div>
    );
  };

  return (
    <div 
      className="target-popup"
      style={{ display: 'block', width: '350px' }}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
    >
      <div className="mb-2">
        <h3 className="text-base font-semibold text-gray-800 mb-3">Target Audience Roles</h3>
      </div>
      
      {renderMemberSection("Organization Level", orgAdded, orgNotAdded)}
      {renderMemberSection("Vertical Level", vertAdded, vertNotAdded)}
      {renderMemberSection("Account Level", accAdded, accNotAdded)}
    </div>
  );
}
