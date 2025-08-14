import { type User, type InsertUser, type SeatingMetric, type InsertSeatingMetric, type ChatMessage, type InsertChatMessage } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  getSeatingMetrics(): Promise<SeatingMetric[]>;
  createSeatingMetric(metric: InsertSeatingMetric): Promise<SeatingMetric>;
  updateSeatingMetric(id: string, metric: Partial<InsertSeatingMetric>): Promise<SeatingMetric | undefined>;
  
  getChatMessages(): Promise<ChatMessage[]>;
  createChatMessage(message: InsertChatMessage): Promise<ChatMessage>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private seatingMetrics: Map<string, SeatingMetric>;
  private chatMessages: Map<string, ChatMessage>;

  constructor() {
    this.users = new Map();
    this.seatingMetrics = new Map();
    this.chatMessages = new Map();
    
    // Initialize default seating metrics
    this.initializeSeatingMetrics();
  }

  private initializeSeatingMetrics() {
    const defaultMetrics: SeatingMetric[] = [
      {
        id: randomUUID(),
        metric: "Seats Allocated (%)",
        frequency: "Daily",
        threshold: "85%",
        organizationMembers: 3,
        verticalMembers: 3,
        accountMembers: 4,
        createdAt: new Date(),
      },
      {
        id: randomUUID(),
        metric: "Seats Unallocated (Count)",
        frequency: "Daily",
        threshold: "> 50 seats",
        organizationMembers: 3,
        verticalMembers: 0,
        accountMembers: 0,
        createdAt: new Date(),
      },
      {
        id: randomUUID(),
        metric: "Floor-wise Utilization",
        frequency: "Daily",
        threshold: "80%",
        organizationMembers: 4,
        verticalMembers: 0,
        accountMembers: 0,
        createdAt: new Date(),
      },
      {
        id: randomUUID(),
        metric: "Seats Reserved but Unused (> 7 days)",
        frequency: "Daily",
        threshold: "> 10 seats",
        organizationMembers: 3,
        verticalMembers: 3,
        accountMembers: 0,
        createdAt: new Date(),
      },
      {
        id: randomUUID(),
        metric: "Department-wise Seat Allocation",
        frequency: "Weekly",
        threshold: "NA",
        organizationMembers: 4,
        verticalMembers: 0,
        accountMembers: 0,
        createdAt: new Date(),
      },
      {
        id: randomUUID(),
        metric: "Peak Hour Occupancy",
        frequency: "Weekly",
        threshold: "> 90%",
        organizationMembers: 0,
        verticalMembers: 3,
        accountMembers: 0,
        createdAt: new Date(),
      },
      {
        id: randomUUID(),
        metric: "Seat Cost Variance",
        frequency: "Weekly",
        threshold: "±5%",
        organizationMembers: 4,
        verticalMembers: 0,
        accountMembers: 0,
        createdAt: new Date(),
      },
      {
        id: randomUUID(),
        metric: "Seats in Maintenance (> 2 weeks)",
        frequency: "Weekly",
        threshold: "> 5 seats",
        organizationMembers: 4,
        verticalMembers: 0,
        accountMembers: 0,
        createdAt: new Date(),
      },
      {
        id: randomUUID(),
        metric: "Available Hot Desks",
        frequency: "Daily",
        threshold: "> 15",
        organizationMembers: 0,
        verticalMembers: 3,
        accountMembers: 3,
        createdAt: new Date(),
      },
      {
        id: randomUUID(),
        metric: "Utilization Trend (7 days)",
        frequency: "Weekly",
        threshold: "NA",
        organizationMembers: 0,
        verticalMembers: 3,
        accountMembers: 3,
        createdAt: new Date(),
      },
    ];

    defaultMetrics.forEach(metric => {
      this.seatingMetrics.set(metric.id, metric);
    });
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async getSeatingMetrics(): Promise<SeatingMetric[]> {
    return Array.from(this.seatingMetrics.values());
  }

  async createSeatingMetric(metric: InsertSeatingMetric): Promise<SeatingMetric> {
    const id = randomUUID();
    const newMetric: SeatingMetric = { 
      ...metric, 
      id,
      createdAt: new Date(),
    };
    this.seatingMetrics.set(id, newMetric);
    return newMetric;
  }

  async updateSeatingMetric(id: string, metric: Partial<InsertSeatingMetric>): Promise<SeatingMetric | undefined> {
    const existing = this.seatingMetrics.get(id);
    if (!existing) return undefined;
    
    const updated: SeatingMetric = { ...existing, ...metric };
    this.seatingMetrics.set(id, updated);
    return updated;
  }

  async getChatMessages(): Promise<ChatMessage[]> {
    return Array.from(this.chatMessages.values()).sort(
      (a, b) => a.timestamp!.getTime() - b.timestamp!.getTime()
    );
  }

  async createChatMessage(message: InsertChatMessage): Promise<ChatMessage> {
    const id = randomUUID();
    const newMessage: ChatMessage = { 
      ...message, 
      id,
      timestamp: new Date(),
    };
    this.chatMessages.set(id, newMessage);
    return newMessage;
  }
}

export const storage = new MemStorage();
