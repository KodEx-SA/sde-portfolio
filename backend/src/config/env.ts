import { config } from "dotenv";
config({ path: [".env.local", ".env"], quiet: true });

export const env = {
  // Server
  PORT: Number(process.env.PORT ?? 8080),
  NODE_ENV: process.env.NODE_ENV ?? "development",
  
  ALLOWED_ORIGINS: (process.env.ALLOWED_ORIGINS ?? "http://localhost:3000")
    .split(",")
    .map((o) => o.trim())
    .filter(Boolean),

  // Chatbot (Groq)
  GROQ_API_KEY: process.env.GROQ_API_KEY ?? "",
  RESEND_API_KEY: process.env.RESEND_API_KEY ?? "",
  CONTACT_TO_EMAIL: process.env.CONTACT_TO_EMAIL ?? "",

  // Optional persistence
  SUPABASE_URL: process.env.SUPABASE_URL ?? "",
  SUPABASE_SERVICE_ROLE_KEY: process.env.SUPABASE_SERVICE_ROLE_KEY ?? "",

  // Simple shared-secret to protect the analytics dashboard endpoint
  ADMIN_TOKEN: process.env.ADMIN_TOKEN ?? "",
};

export const hasGroq = Boolean(env.GROQ_API_KEY);
export const hasEmail = Boolean(env.RESEND_API_KEY && env.CONTACT_TO_EMAIL);
export const hasSupabase = Boolean(env.SUPABASE_URL && env.SUPABASE_SERVICE_ROLE_KEY);
