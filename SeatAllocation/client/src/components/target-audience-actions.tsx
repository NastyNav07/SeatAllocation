import { useState } from "react";
import { Search, Plus, Trash2, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

interface Member {
  id: string;
  name: string;
  role: string;
  level: string;
  isActive: boolean;
}

interface TargetAudienceActionsProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function TargetAudienceActions({ isOpen, onClose }: TargetAudienceActionsProps) {
  const [activeTab, setActiveTab] = useState("organization");
  const [searchQuery, setSearchQuery] = useState("");
  const [showAddModal, setShowAddModal] = useState(false);
  const [newMember, setNewMember] = useState({ name: "", role: "", level: "" });

  const [organizationMembers, setOrganizationMembers] = useState<Member[]>([
    { id: "1", name: "Rajesh Kumar", role: "Head of Operations", level: "L8", isActive: true },
    { id: "2", name: "Priya Sharma", role: "Operations Manager", level: "L6", isActive: true },
    { id: "3", name: "Amit Patel", role: "Facility Coordinator", level: "L4", isActive: false },
    { id: "4", name: "Sneha Reddy", role: "Space Analyst", level: "L3", isActive: true },
  ]);

  const [verticalMembers, setVerticalMembers] = useState<Member[]>([
    { id: "1", name: "Arjun Singh", role: "Engineering Lead", level: "L7", isActive: true },
    { id: "2", name: "Kavitha Nair", role: "Product Manager", level: "L6", isActive: true },
    { id: "3", name: "Rohit Agarwal", role: "Sales Director", level: "L7", isActive: false },
    { id: "4", name: "Meera Joshi", role: "Marketing Head", level: "L6", isActive: true },
  ]);

  const [accountMembers, setAccountMembers] = useState<Member[]>([
    { id: "1", name: "Sanjay Gupta", role: "Account Manager", level: "L5", isActive: true },
    { id: "2", name: "Asha Iyer", role: "Client Success", level: "L4", isActive: true },
    { id: "3", name: "Vikram Rao", role: "Business Analyst", level: "L4", isActive: false },
    { id: "4", name: "Divya Krishnan", role: "Account Executive", level: "L3", isActive: true },
  ]);

  const getCurrentMembers = () => {
    switch (activeTab) {
      case "organization": return organizationMembers;
      case "vertical": return verticalMembers;
      case "account": return accountMembers;
      default: return [];
    }
  };

  const setCurrentMembers = (members: Member[]) => {
    switch (activeTab) {
      case "organization": setOrganizationMembers(members); break;
      case "vertical": setVerticalMembers(members); break;
      case "account": setAccountMembers(members); break;
    }
  };

  const filteredMembers = getCurrentMembers().filter(member =>
    member.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    member.role.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const toggleMemberStatus = (id: string) => {
    const currentMembers = getCurrentMembers();
    const updatedMembers = currentMembers.map(member =>
      member.id === id ? { ...member, isActive: !member.isActive } : member
    );
    setCurrentMembers(updatedMembers);
  };

  const removeMember = (id: string) => {
    if (confirm("Are you sure you want to remove this member?")) {
      const currentMembers = getCurrentMembers();
      const updatedMembers = currentMembers.filter(member => member.id !== id);
      setCurrentMembers(updatedMembers);
    }
  };

  const addMember = () => {
    if (newMember.name && newMember.role && newMember.level) {
      const currentMembers = getCurrentMembers();
      const newMemberObj: Member = {
        id: Date.now().toString(),
        name: newMember.name,
        role: newMember.role,
        level: newMember.level,
        isActive: true
      };
      setCurrentMembers([...currentMembers, newMemberObj]);
      setNewMember({ name: "", role: "", level: "" });
      setShowAddModal(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50" onClick={onClose}>
      <div className="bg-white rounded-lg w-full max-w-4xl mx-4 max-h-[80vh] overflow-hidden" onClick={e => e.stopPropagation()}>
        {/* Header */}
        <div className="flex justify-between items-center p-6 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">Target Audience Management</h3>
          <Button variant="ghost" size="sm" onClick={onClose}>
            <X className="w-4 h-4" />
          </Button>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-gray-200">
          {["organization", "vertical", "account"].map((tab) => (
            <button
              key={tab}
              className={`px-6 py-3 text-sm font-medium capitalize ${
                activeTab === tab
                  ? "text-blue-600 border-b-2 border-blue-600"
                  : "text-gray-500 hover:text-gray-700"
              }`}
              onClick={() => setActiveTab(tab)}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="p-6">
          {/* Search and Add */}
          <div className="flex justify-between items-center mb-6">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input
                placeholder="Search members..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <Button
              onClick={() => setShowAddModal(true)}
              className="bg-blue-500 hover:bg-blue-600 text-white"
            >
              <Plus className="w-4 h-4 mr-2" />
              Add Member
            </Button>
          </div>

          {/* Members List */}
          <div className="space-y-3 max-h-96 overflow-y-auto">
            {filteredMembers.map((member) => (
              <div key={member.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-4">
                  <button
                    onClick={() => toggleMemberStatus(member.id)}
                    className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                      member.isActive
                        ? "bg-green-500 border-green-500 text-white"
                        : "bg-gray-300 border-gray-300"
                    }`}
                  >
                    {member.isActive && "✓"}
                  </button>
                  <div>
                    <p className="font-medium text-gray-900">{member.name}</p>
                    <p className="text-sm text-gray-500">{member.role} • Level {member.level}</p>
                  </div>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => removeMember(member.id)}
                  className="text-red-500 hover:text-red-700 hover:bg-red-50"
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            ))}
          </div>

          {filteredMembers.length === 0 && (
            <div className="text-center py-8 text-gray-500">
              No members found matching your search.
            </div>
          )}
        </div>

        {/* Add Member Modal */}
        {showAddModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-60">
            <div className="bg-white rounded-lg p-6 w-full max-w-md mx-4">
              <h4 className="text-lg font-semibold text-gray-900 mb-4">Add New Member</h4>
              <div className="space-y-4">
                <Input
                  placeholder="Full Name"
                  value={newMember.name}
                  onChange={(e) => setNewMember({ ...newMember, name: e.target.value })}
                />
                <Input
                  placeholder="Role/Position"
                  value={newMember.role}
                  onChange={(e) => setNewMember({ ...newMember, role: e.target.value })}
                />
                <Select value={newMember.level} onValueChange={(value) => setNewMember({ ...newMember, level: value })}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select Level" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="L3">Level 3</SelectItem>
                    <SelectItem value="L4">Level 4</SelectItem>
                    <SelectItem value="L5">Level 5</SelectItem>
                    <SelectItem value="L6">Level 6</SelectItem>
                    <SelectItem value="L7">Level 7</SelectItem>
                    <SelectItem value="L8">Level 8</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="flex justify-end space-x-3 mt-6">
                <Button variant="outline" onClick={() => setShowAddModal(false)}>
                  Cancel
                </Button>
                <Button onClick={addMember} className="bg-blue-500 hover:bg-blue-600 text-white">
                  Add Member
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}