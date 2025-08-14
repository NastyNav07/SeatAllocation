import { useState, useEffect, useRef } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Bot, ChevronDown, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type { ChatMessage } from "@shared/schema";

export default function Chatbot() {
  const [inputMessage, setInputMessage] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const queryClient = useQueryClient();

  const { data: messages = [] } = useQuery<ChatMessage[]>({
    queryKey: ["/api/chat-messages"],
    refetchInterval: 1000, // Poll for new messages
  });

  const sendMessageMutation = useMutation({
    mutationFn: async (message: { message: string; sender: string }) => {
      const response = await fetch("/api/chat-messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(message),
      });
      if (!response.ok) throw new Error("Failed to send message");
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/chat-messages"] });
    },
  });

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = () => {
    if (inputMessage.trim()) {
      sendMessageMutation.mutate({
        message: inputMessage,
        sender: "user"
      });
      setInputMessage("");
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleSendMessage();
    }
  };

  const formatTime = (timestamp: Date) => {
    return new Date(timestamp).toLocaleString("en-US", {
      day: "numeric",
      month: "numeric",
      hour: "numeric",
      minute: "2-digit",
      hour12: true
    });
  };

  return (
    <div className="w-80 bg-white border-l border-gray-200 flex flex-col">
      {/* Chat Header */}
      <div className="p-4 border-b border-gray-200 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
            <Bot className="w-4 h-4 text-white" />
          </div>
          <span className="font-medium text-gray-900">Agent Q</span>
        </div>
        <ChevronDown className="w-4 h-4 text-gray-400" />
      </div>

      {/* Chat Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {/* Initial bot introduction */}
        <div className="flex space-x-2">
          <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center flex-shrink-0">
            <Bot className="w-4 h-4 text-white" />
          </div>
          <div>
            <div className="bg-blue-50 rounded-lg p-3 max-w-xs">
              <p className="text-sm text-gray-800">Hello, I'm Agent Q.</p>
              <p className="text-sm text-gray-800 mt-1">I can answer your questions on the following topics:</p>
            </div>
            <div className="text-xs text-gray-500 mt-1">18/02 6:11 pm</div>
          </div>
        </div>

        {/* Topic Tags */}
        <div className="flex flex-wrap gap-2 ml-10">
          <span className="px-3 py-1 bg-blue-100 text-blue-700 text-xs rounded-full">Seat Allocation</span>
          <span className="px-3 py-1 bg-blue-100 text-blue-700 text-xs rounded-full">Utilization</span>
          <span className="px-3 py-1 bg-blue-100 text-blue-700 text-xs rounded-full">Floor Occupancy</span>
          <span className="px-3 py-1 bg-blue-100 text-blue-700 text-xs rounded-full">Reservation</span>
          <span className="px-3 py-1 bg-blue-100 text-blue-700 text-xs rounded-full">Cost Impact</span>
          <span className="px-3 py-1 bg-blue-100 text-blue-700 text-xs rounded-full">Maintenance</span>
        </div>

        {/* Bot guidance message */}
        <div className="flex space-x-2">
          <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center flex-shrink-0">
            <Bot className="w-4 h-4 text-white" />
          </div>
          <div>
            <div className="bg-blue-50 rounded-lg p-3 max-w-xs">
              <p className="text-sm text-gray-800">I am trained to answer Allocation & Utilization questions for now.</p>
              <p className="text-sm text-gray-800 mt-2">For Example:</p>
              <p className="text-sm text-blue-600 mt-1">"How many seats are unallocated right now?"</p>
              <p className="text-sm text-blue-600 mt-1">"What is the utilization % for Floor 3?"</p>
            </div>
            <div className="text-xs text-gray-500 mt-1">18/02 6:11 pm</div>
          </div>
        </div>

        {/* Set Preference Button */}
        <div className="ml-10">
          <Button className="px-4 py-2 bg-blue-500 text-white text-sm rounded-lg hover:bg-blue-600">
            Set Preference
          </Button>
        </div>

        {/* Dynamic Messages */}
        {messages.map((message) => (
          <div key={message.id} className="flex space-x-2">
            {message.sender === 'agent' ? (
              <>
                <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center flex-shrink-0">
                  <Bot className="w-4 h-4 text-white" />
                </div>
                <div>
                  <div className="bg-blue-50 rounded-lg p-3 max-w-xs">
                    <p className="text-sm text-gray-800">{message.message}</p>
                  </div>
                  <div className="text-xs text-gray-500 mt-1">
                    {formatTime(message.timestamp!)}
                  </div>
                </div>
              </>
            ) : (
              <>
                <img 
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=32&h=32" 
                  alt="User" 
                  className="w-8 h-8 rounded-full flex-shrink-0"
                />
                <div>
                  <div className="bg-gray-100 rounded-lg p-3 max-w-xs">
                    <p className="text-sm text-gray-800">{message.message}</p>
                  </div>
                  <div className="text-xs text-gray-500 mt-1">
                    {formatTime(message.timestamp!)}
                  </div>
                </div>
              </>
            )}
          </div>
        ))}
        
        <div ref={messagesEndRef} />
      </div>

      {/* Chat Input */}
      <div className="p-4 border-t border-gray-200">
        <div className="flex space-x-2">
          <Input
            type="text"
            placeholder="Ask your question here"
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            onKeyPress={handleKeyPress}
            className="flex-1"
          />
          <Button 
            onClick={handleSendMessage}
            disabled={!inputMessage.trim() || sendMessageMutation.isPending}
            className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
          >
            <Send className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
