import { type User, type InsertUser, type LoginUser } from "@shared/schema";
import { randomUUID } from "crypto";
import { promises as fs } from "fs";
import path from "path";
import bcrypt from "bcrypt";

const SALT_ROUNDS = 10;

const USERS_FILE = path.join(process.cwd(), "users.txt");

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  loginUser(credentials: LoginUser): Promise<User | null>;
  googleDemoLogin(email: string): Promise<User | null>;
  getAllUsers(): Promise<User[]>;
  verifyPassword(userId: string, password: string): Promise<boolean>;
  deleteUser(userId: string, password: string): Promise<boolean>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private initialized: boolean = false;

  constructor() {
    this.users = new Map();
    this.initializeFromFile();
  }

  private async initializeFromFile(): Promise<void> {
    if (this.initialized) return;
    
    let needsMigration = false;
    
    try {
      const fileContent = await fs.readFile(USERS_FILE, "utf-8");
      const lines = fileContent.split("\n").filter(line => line.trim());
      
      for (const line of lines) {
        try {
          const user = JSON.parse(line) as User;
          if (!user.authProvider) {
            user.authProvider = "local";
            needsMigration = true;
          }
          this.users.set(user.id, user);
        } catch (e) {
          console.error("Error parsing user line:", e);
        }
      }
      console.log(`Loaded ${this.users.size} users from file`);
      
      if (needsMigration) {
        console.log("Migrating legacy users: adding authProvider field");
        await this.saveToFile();
      }
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code === "ENOENT") {
        console.log("No existing users file found, starting fresh");
      } else {
        console.error("Error reading users file:", error);
      }
    }
    
    this.initialized = true;
  }

  private async saveToFile(): Promise<void> {
    try {
      const lines = Array.from(this.users.values())
        .map(user => JSON.stringify(user))
        .join("\n");
      
      await fs.writeFile(USERS_FILE, lines + "\n", "utf-8");
      console.log(`Saved ${this.users.size} users to file`);
    } catch (error) {
      console.error("Error writing users file:", error);
      throw error;
    }
  }

  async getUser(id: string): Promise<User | undefined> {
    await this.initializeFromFile();
    return this.users.get(id);
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    await this.initializeFromFile();
    return Array.from(this.users.values()).find(
      (user) => user.email.toLowerCase() === email.toLowerCase(),
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    await this.initializeFromFile();
    
    const existingUser = await this.getUserByEmail(insertUser.email);
    if (existingUser) {
      throw new Error("User with this email already exists");
    }

    const hashedPassword = await bcrypt.hash(insertUser.password, SALT_ROUNDS);
    
    const id = randomUUID();
    const authProvider = (insertUser as any).authProvider || "local";
    const user: User = { ...insertUser, password: hashedPassword, id, authProvider };
    this.users.set(id, user);
    
    await this.saveToFile();
    
    return user;
  }

  async googleDemoLogin(email: string): Promise<User | null> {
    await this.initializeFromFile();
    
    const user = await this.getUserByEmail(email);
    
    if (!user) {
      return null;
    }

    // In development, allow local accounts for demo purposes
    if (process.env.NODE_ENV !== "production") {
      return user;
    }

    // In production, only allow google-demo accounts
    if (user.authProvider !== "google-demo") {
      return null;
    }

    return user;
  }

  async loginUser(credentials: LoginUser): Promise<User | null> {
    await this.initializeFromFile();
    
    const user = await this.getUserByEmail(credentials.email);
    
    if (!user) {
      return null;
    }

    const isPasswordValid = await bcrypt.compare(credentials.password, user.password);
    
    if (!isPasswordValid) {
      return null;
    }

    return user;
  }

  async getAllUsers(): Promise<User[]> {
    await this.initializeFromFile();
    return Array.from(this.users.values());
  }

  async verifyPassword(userId: string, password: string): Promise<boolean> {
    await this.initializeFromFile();
    
    const user = await this.getUser(userId);
    
    if (!user) {
      return false;
    }

    // For non-local users (Google demo), no password verification needed
    if (user.authProvider !== "local") {
      return true;
    }

    // Verify password using bcrypt for local users
    const isPasswordValid = await bcrypt.compare(password, user.password);
    
    return isPasswordValid;
  }

  async deleteUser(userId: string, password: string): Promise<boolean> {
    await this.initializeFromFile();
    
    const user = await this.getUser(userId);
    
    if (!user) {
      return false;
    }

    // For non-local users (Google demo), no password verification needed
    if (user.authProvider !== "local") {
      // Delete user from Map
      this.users.delete(userId);
      
      // Save updated users list to file
      await this.saveToFile();
      
      return true;
    }

    // Verify password for local users
    const isPasswordValid = await bcrypt.compare(password, user.password);
    
    if (!isPasswordValid) {
      return false;
    }

    // Delete user from Map
    this.users.delete(userId);
    
    // Save updated users list to file
    await this.saveToFile();
    
    return true;
  }
}

export const storage = new MemStorage();
