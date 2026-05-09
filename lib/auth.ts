import jwt from "jsonwebtoken";
import { cookies } from "next/headers";

const JWT_SECRET = process.env.JWT_SECRET!;
const COOKIE_NAME = "rsh_token";

export interface JWTPayload {
  id: number;
  username: string;
  name: string;
  role: "ADMIN" | "EDITOR";
}

export function signToken(payload: JWTPayload): string {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: "30m" });
}

export function verifyToken(token: string): JWTPayload | null {
  try {
    return jwt.verify(token, JWT_SECRET) as JWTPayload;
  } catch {
    return null;
  }
}

export async function getSession(): Promise<JWTPayload | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(COOKIE_NAME)?.value;
  if (!token) return null;
  return verifyToken(token);
}

export function cookieName() {
  return COOKIE_NAME;
}

// Simple in-memory rate limiter (5 attempts per 15 minutes per IP)
const loginAttempts = new Map<string, { count: number; resetAt: number }>();

export function checkRateLimit(ip: string): { allowed: boolean; remaining: number } {
  const now = Date.now();
  const window = 15 * 60 * 1000;
  const max = 5;

  const entry = loginAttempts.get(ip);

  if (!entry || now > entry.resetAt) {
    loginAttempts.set(ip, { count: 1, resetAt: now + window });
    return { allowed: true, remaining: max - 1 };
  }

  if (entry.count >= max) {
    return { allowed: false, remaining: 0 };
  }

  entry.count++;
  return { allowed: true, remaining: max - entry.count };
}

export function resetRateLimit(ip: string) {
  loginAttempts.delete(ip);
}

// ── Admin Authorization Helper ─────────────────────────────────────────────────

export async function requireAdmin(): Promise<Response | null> {
  const session = await getSession();
  if (!session || session.role !== "ADMIN") {
    return new Response(JSON.stringify({ error: "Unauthorized" }), {
      status: 401,
      headers: { "Content-Type": "application/json" },
    });
  }
  return null; // null = authorized
}

// ── Confirm Code Rate Limiter (10 attempts / 15 min per IP) ───────────────────

const confirmAttempts = new Map<string, { count: number; resetAt: number }>();

export function checkConfirmRateLimit(ip: string): { allowed: boolean } {
  const now = Date.now();
  const window = 15 * 60 * 1000;
  const max = 10;

  const entry = confirmAttempts.get(ip);

  if (!entry || now > entry.resetAt) {
    confirmAttempts.set(ip, { count: 1, resetAt: now + window });
    return { allowed: true };
  }

  if (entry.count >= max) {
    return { allowed: false };
  }

  entry.count++;
  return { allowed: true };
}
