import { Router, type IRouter, type Request, type Response } from "express";
import bcrypt from "bcryptjs";
import crypto from "crypto";
import { db, usersTable } from "@workspace/db";
import { eq } from "drizzle-orm";
import {
  createSession,
  SESSION_COOKIE,
  SESSION_TTL,
} from "../lib/auth";

const router: IRouter = Router();

function setSessionCookie(res: Response, sid: string) {
  res.cookie(SESSION_COOKIE, sid, {
    httpOnly: true,
    secure: true,
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_TTL,
  });
}

/* ─── Register with full profile ─── */
router.post("/local-auth/register", async (req: Request, res: Response) => {
  const { name, dateOfBirth, city, country, language } = req.body;

  if (!name || typeof name !== "string" || name.trim().length < 2) {
    res.status(400).json({ error: "Name must be at least 2 characters" });
    return;
  }
  if (!dateOfBirth || typeof dateOfBirth !== "string") {
    res.status(400).json({ error: "Date of birth is required" });
    return;
  }

  const trimmedName = name.trim();
  const passwordSeed = `${trimmedName.toLowerCase()}:${dateOfBirth}`;
  const passwordHash = await bcrypt.hash(passwordSeed, 10);
  const dobDate = new Date(dateOfBirth);

  // Check if user already exists by displayName + dateOfBirth
  const existing = await db
    .select()
    .from(usersTable)
    .where(eq(usersTable.displayName, trimmedName))
    .limit(1);

  if (existing.length > 0 && existing[0].dateOfBirth) {
    const existingDob = new Date(existing[0].dateOfBirth);
    const sameDob =
      existingDob.getFullYear() === dobDate.getFullYear() &&
      existingDob.getMonth() === dobDate.getMonth() &&
      existingDob.getDate() === dobDate.getDate();

    if (sameDob) {
      // Already registered — treat as login
      const sessionData = {
        user: {
          id: existing[0].id,
          email: existing[0].email ?? null,
          firstName: existing[0].firstName ?? existing[0].displayName ?? null,
          lastName: existing[0].lastName ?? null,
          profileImageUrl: existing[0].profileImageUrl ?? null,
        },
        access_token: "",
        refresh_token: undefined,
        expires_at: Math.floor(Date.now() / 1000) + 86400 * 7,
      };
      const sid = await createSession(sessionData);
      setSessionCookie(res, sid);
      res.json({ success: true, user: { id: existing[0].id, name: trimmedName }, isNew: false });
      return;
    }
  }

  // Create new user with full profile
  const id = crypto.randomUUID();
  const [newUser] = await db
    .insert(usersTable)
    .values({
      id,
      displayName: trimmedName,
      city: city?.trim() || null,
      country: country?.trim() || null,
      dateOfBirth: dobDate,
      preferredLanguage: language || "en",
      passwordHash,
      authProvider: "local",
    })
    .returning();

  const sessionData = {
    user: {
      id: newUser.id,
      email: newUser.email ?? null,
      firstName: newUser.firstName ?? newUser.displayName ?? null,
      lastName: newUser.lastName ?? null,
      profileImageUrl: newUser.profileImageUrl ?? null,
    },
    access_token: "",
    refresh_token: undefined,
    expires_at: Math.floor(Date.now() / 1000) + 86400 * 7,
  };

  const sid = await createSession(sessionData);
  setSessionCookie(res, sid);
  res.status(201).json({ success: true, user: { id: newUser.id, name: trimmedName }, isNew: true });
});

/* ─── Login with name + date of birth ─── */
router.post("/local-auth/login", async (req: Request, res: Response) => {
  const { name, dateOfBirth } = req.body;

  if (!name || typeof name !== "string" || name.trim().length < 2) {
    res.status(400).json({ error: "Name must be at least 2 characters" });
    return;
  }
  if (!dateOfBirth || typeof dateOfBirth !== "string") {
    res.status(400).json({ error: "Date of birth is required" });
    return;
  }

  const trimmedName = name.trim();
  const dobDate = new Date(dateOfBirth);

  const candidates = await db
    .select()
    .from(usersTable)
    .where(eq(usersTable.displayName, trimmedName));

  const user = candidates.find((u) => {
    if (!u.dateOfBirth) return false;
    const uDob = new Date(u.dateOfBirth);
    return (
      uDob.getFullYear() === dobDate.getFullYear() &&
      uDob.getMonth() === dobDate.getMonth() &&
      uDob.getDate() === dobDate.getDate()
    );
  });

  if (!user) {
    res.status(401).json({ error: "No account found with that name and date of birth" });
    return;
  }

  const sessionData = {
    user: {
      id: user.id,
      email: user.email ?? null,
      firstName: user.firstName ?? user.displayName ?? null,
      lastName: user.lastName ?? null,
      profileImageUrl: user.profileImageUrl ?? null,
    },
    access_token: "",
    refresh_token: undefined,
    expires_at: Math.floor(Date.now() / 1000) + 86400 * 7,
  };

  const sid = await createSession(sessionData);
  setSessionCookie(res, sid);
  res.json({ success: true, user: { id: user.id, name: trimmedName }, isNew: false });
});

export default router;
