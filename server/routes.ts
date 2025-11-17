import type { Express, Request, Response } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertUserSchema, loginSchema, googleDemoLoginSchema, submitQuizSchema } from "@shared/schema";
import { z } from "zod";
import { db } from "./db";
import { quizResults } from "@shared/schema";
import { eq, desc } from "drizzle-orm";

declare module 'express-session' {
  interface SessionData {
    userId?: string;
  }
}

export async function registerRoutes(app: Express): Promise<Server> {
  app.post("/api/register", async (req: Request, res: Response) => {
    try {
      const validatedData = insertUserSchema.parse(req.body);
      
      const user = await storage.createUser(validatedData);
      
      if (req.session) {
        req.session.userId = user.id;
      }
      
      const { password, ...userWithoutPassword } = user;
      
      res.status(201).json({
        success: true,
        message: "User registered successfully",
        user: userWithoutPassword,
      });
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({
          success: false,
          message: "Validation error",
          errors: error.errors,
        });
      }
      
      if (error instanceof Error && error.message.includes("already exists")) {
        return res.status(409).json({
          success: false,
          message: "A user with this email already exists",
        });
      }
      
      console.error("Registration error:", error);
      res.status(500).json({
        success: false,
        message: "An error occurred during registration",
      });
    }
  });

  app.post("/api/login", async (req: Request, res: Response) => {
    try {
      const validatedData = loginSchema.parse(req.body);
      
      const user = await storage.loginUser(validatedData);
      
      if (!user) {
        return res.status(401).json({
          success: false,
          message: "Invalid email or password",
        });
      }
      
      if (req.session) {
        req.session.userId = user.id;
      }
      
      const { password, ...userWithoutPassword } = user;
      
      res.json({
        success: true,
        message: "Login successful",
        user: userWithoutPassword,
      });
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({
          success: false,
          message: "Validation error",
          errors: error.errors,
        });
      }
      
      console.error("Login error:", error);
      res.status(500).json({
        success: false,
        message: "An error occurred during login",
      });
    }
  });

  app.post("/api/auth/google-demo", async (req: Request, res: Response) => {
    try {
      if (process.env.NODE_ENV === "production") {
        return res.status(403).json({
          success: false,
          message: "Demo authentication is not available in production",
        });
      }

      const validatedData = googleDemoLoginSchema.parse(req.body);
      
      const user = await storage.googleDemoLogin(validatedData.email);
      
      if (!user) {
        return res.status(401).json({
          success: false,
          message: "Demo account not found or not authorized",
        });
      }
      
      if (req.session) {
        req.session.userId = user.id;
      }
      
      const { password, ...userWithoutPassword } = user;
      
      res.json({
        success: true,
        message: "Google demo login successful",
        user: userWithoutPassword,
      });
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({
          success: false,
          message: "Validation error",
          errors: error.errors,
        });
      }
      
      console.error("Google demo login error:", error);
      res.status(500).json({
        success: false,
        message: "An error occurred during Google demo login",
      });
    }
  });

  app.get("/api/auth/session", async (req: Request, res: Response) => {
    try {
      if (!req.session || !req.session.userId) {
        return res.status(200).json({
          success: false,
          user: null,
        });
      }

      const user = await storage.getUser(req.session.userId);
      
      if (!user) {
        req.session.destroy(() => {});
        return res.status(200).json({
          success: false,
          user: null,
        });
      }

      const { password, ...userWithoutPassword } = user;
      
      res.json({
        success: true,
        user: userWithoutPassword,
      });
    } catch (error) {
      console.error("Session check error:", error);
      res.status(500).json({
        success: false,
        message: "An error occurred while checking session",
      });
    }
  });

  app.post("/api/auth/logout", async (req: Request, res: Response) => {
    req.session.destroy((err) => {
      if (err) {
        return res.status(500).json({
          success: false,
          message: "Failed to logout",
        });
      }
      res.json({
        success: true,
        message: "Logged out successfully",
      });
    });
  });

  app.post("/api/auth/verify-password", async (req: Request, res: Response) => {
    try {
      if (!req.session || !req.session.userId) {
        return res.status(401).json({
          success: false,
          message: "Unauthorized",
        });
      }

      const { password } = req.body;

      if (!password || typeof password !== "string") {
        return res.status(400).json({
          success: false,
          message: "Password is required",
        });
      }

      const userId = req.session.userId;
      const isValid = await storage.verifyPassword(userId, password);

      if (!isValid) {
        return res.status(401).json({
          success: false,
          message: "Incorrect password",
        });
      }

      res.json({
        success: true,
        message: "Password verified",
      });
    } catch (error) {
      console.error("Password verification error:", error);
      res.status(500).json({
        success: false,
        message: "An error occurred during password verification",
      });
    }
  });

  app.post("/api/auth/delete-account", async (req: Request, res: Response) => {
    try {
      if (!req.session || !req.session.userId) {
        return res.status(401).json({
          success: false,
          message: "Unauthorized",
        });
      }

      const { password } = req.body;

      // Password can be empty for non-local users (Google demo)
      if (typeof password !== "string") {
        return res.status(400).json({
          success: false,
          message: "Invalid password format",
        });
      }

      const userId = req.session.userId;
      const deleted = await storage.deleteUser(userId, password);

      if (!deleted) {
        return res.status(401).json({
          success: false,
          message: "Incorrect password",
        });
      }

      // Destroy session after successful deletion
      req.session.destroy((err) => {
        if (err) {
          console.error("Session destruction error after account deletion:", err);
        }
      });

      res.json({
        success: true,
        message: "Account deleted successfully",
      });
    } catch (error) {
      console.error("Delete account error:", error);
      res.status(500).json({
        success: false,
        message: "An error occurred during account deletion",
      });
    }
  });

  app.get("/api/users", async (req, res) => {
    try {
      const users = await storage.getAllUsers();
      
      const usersWithoutPasswords = users.map(({ password, ...user }) => user);
      
      res.json({
        success: true,
        users: usersWithoutPasswords,
      });
    } catch (error) {
      console.error("Error fetching users:", error);
      res.status(500).json({
        success: false,
        message: "An error occurred while fetching users",
      });
    }
  });

  app.post("/api/chat", async (req: Request, res: Response) => {
    try {
      if (!req.session || !req.session.userId) {
        return res.status(401).json({
          success: false,
          message: "Unauthorized",
        });
      }

      const { message } = req.body;

      if (!message || typeof message !== "string") {
        return res.status(400).json({
          success: false,
          message: "Message is required",
        });
      }

      const OpenAI = (await import("openai")).default;
      const openai = new OpenAI({
        baseURL: process.env.AI_INTEGRATIONS_OPENAI_BASE_URL,
        apiKey: process.env.AI_INTEGRATIONS_OPENAI_API_KEY,
      });

      const completion = await openai.chat.completions.create({
        model: "gpt-4o-mini",
        messages: [
          {
            role: "system",
            content: "You are a helpful AI tutor assistant. You specialize in helping students with academic questions across all subjects including math, science, history, literature, and more. Provide clear, educational explanations. If a question is not academic or educational in nature, politely redirect the user to ask questions related to their studies.",
          },
          {
            role: "user",
            content: message,
          },
        ],
      });

      const aiResponse = completion.choices[0]?.message?.content || "I apologize, but I couldn't generate a response. Please try again.";

      res.json({
        success: true,
        message: aiResponse,
      });
    } catch (error) {
      console.error("Chat error:", error);
      res.status(500).json({
        success: false,
        message: "An error occurred while processing your request",
      });
    }
  });

  app.post("/api/quiz/submit", async (req: Request, res: Response) => {
    try {
      if (!req.session || !req.session.userId) {
        return res.status(401).json({
          success: false,
          message: "Unauthorized",
        });
      }

      const validatedData = submitQuizSchema.parse(req.body);
      const userId = req.session.userId;

      const quizQuestions = [
        {
          id: 1,
          question: "About how often does your mind wander away from the task at hand?",
          options: ["0 times", "1-3 times", "4-7 times", "7+ times"],
        },
        {
          id: 2,
          question: "How do you prefer to learn new information?",
          options: ["Visual aids", "Listening to lectures", "Hands-on practice", "Reading texts"],
        },
        {
          id: 3,
          question: "What environment helps you focus best?",
          options: ["Complete silence", "Background music", "Quiet with some noise", "Busy environment"],
        },
      ];

      const answersText = validatedData.answers.map((answerIndex, questionIndex) => {
        const question = quizQuestions[questionIndex];
        return `Question: ${question.question}\nAnswer: ${question.options[answerIndex]}`;
      }).join("\n\n");

      const OpenAI = (await import("openai")).default;
      const openai = new OpenAI({
        baseURL: process.env.AI_INTEGRATIONS_OPENAI_BASE_URL,
        apiKey: process.env.AI_INTEGRATIONS_OPENAI_API_KEY,
      });

      const completion = await openai.chat.completions.create({
        model: "gpt-4o-mini",
        messages: [
          {
            role: "system",
            content: `You are an educational psychologist specializing in learning styles. Based on quiz answers, you will analyze the user's learning patterns and provide personalized insights.

Your response MUST be a valid JSON object with this exact structure:
{
  "learningStyleType": "A short, memorable name (2-4 words)",
  "characteristics": ["Behavior 1", "Behavior 2", "Behavior 3"],
  "studyTips": ["Technique 1", "Technique 2", "Technique 3", "Technique 4"]
}

IMPORTANT CONTENT RULES:
- Use ONLY plain text - no mathematical equations, symbols, LaTeX, or complex formatting
- Write in clear, simple sentences that anyone can understand
- Use everyday language, not technical jargon
- If quiz answers seem unrelated to learning or contain inappropriate content, politely decline with a message like "I can only provide learning style analysis based on academic-related quiz responses"
- Stay focused on academic and educational topics only
- Never engage with non-academic, offensive, or inappropriate content

FORMATTING RULES:
- learningStyleType: Create a creative, concise name that captures their learning style (plain text only)
- characteristics: Provide exactly 3 bullet points describing behaviors they display when learning (simple sentences)
- studyTips: Provide exactly 4 practical techniques to improve their learning experience (actionable advice in plain text)
- All fields must be filled with meaningful, personalized content based on their answers
- Return ONLY the JSON object, no additional text`,
          },
          {
            role: "user",
            content: `Analyze these learning style quiz answers and provide personalized insights:\n\n${answersText}`,
          },
        ],
      });

      const aiResponse = completion.choices[0]?.message?.content || "";
      
      let parsedResponse;
      try {
        parsedResponse = JSON.parse(aiResponse);
      } catch {
        return res.status(500).json({
          success: false,
          message: "Failed to analyze quiz results",
        });
      }

      await db.insert(quizResults).values({
        userId,
        answers: validatedData.answers,
        learningStyleType: parsedResponse.learningStyleType,
        characteristics: parsedResponse.characteristics,
        studyTips: parsedResponse.studyTips,
      });

      res.json({
        success: true,
        result: parsedResponse,
      });
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({
          success: false,
          message: "Validation error",
          errors: error.errors,
        });
      }
      
      console.error("Quiz submission error:", error);
      res.status(500).json({
        success: false,
        message: "An error occurred while processing your quiz",
      });
    }
  });

  app.get("/api/quiz/results", async (req: Request, res: Response) => {
    try {
      if (!req.session || !req.session.userId) {
        return res.status(401).json({
          success: false,
          message: "Unauthorized",
        });
      }

      const userId = req.session.userId;

      const results = await db
        .select()
        .from(quizResults)
        .where(eq(quizResults.userId, userId))
        .orderBy(desc(quizResults.createdAt))
        .limit(1);

      if (results.length === 0) {
        return res.json({
          success: true,
          result: null,
        });
      }

      res.json({
        success: true,
        result: results[0],
      });
    } catch (error) {
      console.error("Quiz results retrieval error:", error);
      res.status(500).json({
        success: false,
        message: "An error occurred while retrieving quiz results",
      });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
