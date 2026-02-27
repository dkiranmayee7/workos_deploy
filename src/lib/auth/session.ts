import { getIronSession, IronSession } from 'iron-session';
import { cookies } from 'next/headers';
import { SessionData } from '@/types/user';

const sessionPassword = process.env.IRON_SESSION_PASSWORD;
if (!sessionPassword || sessionPassword.length < 32) {
  throw new Error('IRON_SESSION_PASSWORD must be set and at least 32 characters long');
}

export const sessionOptions = {
  password: sessionPassword,
  cookieName: 'workos_session',
  cookieOptions: {
    secure: process.env.NODE_ENV === 'production',
    httpOnly: true,
    sameSite: 'lax' as const,
    maxAge: 60 * 60 * 24 * 7, // 7 days
  },
};

export async function getSession(): Promise<IronSession<SessionData>> {
  const cookieStore = await cookies();
  return getIronSession<SessionData>(cookieStore, sessionOptions);
}

export async function getCurrentUser(): Promise<SessionData | null> {
  const session = await getSession();
  if (!session.isLoggedIn) {
    return null;
  }
  return {
    userId: session.userId,
    username: session.username,
    email: session.email,
    role: session.role,
    isLoggedIn: session.isLoggedIn,
  };
}
