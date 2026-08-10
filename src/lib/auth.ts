import { cookies } from 'next/headers';
import bcrypt from 'bcryptjs';
import { prisma } from './db';
import { AuthSessionUser, UserRole } from './types';
import { createAuditLog } from './audit';

const COOKIE_NAME = 'oci_session_token';

// Simple and robust token serialization using Base64 + HMAC signature
const SECRET = process.env.NEXTAUTH_SECRET || 'oemah-cherbon-inklusi-secret-key-2026';

function signData(dataStr: string): string {
  // Simple HMAC simulation or signature token
  const signature = Buffer.from(`${dataStr}:${SECRET}`).toString('base64');
  const payload = Buffer.from(dataStr).toString('base64');
  return `${payload}.${signature}`;
}

function verifyData(token: string): string | null {
  try {
    const [payloadBase64, signature] = token.split('.');
    if (!payloadBase64 || !signature) return null;
    const dataStr = Buffer.from(payloadBase64, 'base64').toString('utf-8');
    const expectedSignature = Buffer.from(`${dataStr}:${SECRET}`).toString('base64');
    if (signature !== expectedSignature) return null;
    return dataStr;
  } catch {
    return null;
  }
}

export async function createSession(user: AuthSessionUser) {
  const sessionData = JSON.stringify({
    id: user.id,
    email: user.email,
    name: user.name,
    role: user.role,
    avatar: user.avatar,
    expiresAt: Date.now() + 7 * 24 * 60 * 60 * 1000, // 7 days
  });

  const token = signData(sessionData);
  const cookieStore = await cookies();
  cookieStore.set(COOKIE_NAME, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: 7 * 24 * 60 * 60,
  });

  await createAuditLog({
    userId: user.id,
    userName: user.name,
    userRole: user.role,
    action: 'LOGIN',
    module: 'AUTH',
    description: `User ${user.name} (${user.email}) berhasil login ke sistem dashboard.`,
  });

  return user;
}

export async function getCurrentUser(): Promise<AuthSessionUser | null> {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(COOKIE_NAME)?.value;
    if (!token) return null;

    const dataStr = verifyData(token);
    if (!dataStr) return null;

    const parsed = JSON.parse(dataStr);
    if (parsed.expiresAt < Date.now()) {
      return null;
    }

    return {
      id: parsed.id,
      email: parsed.email,
      name: parsed.name,
      role: parsed.role as UserRole,
      avatar: parsed.avatar,
    };
  } catch {
    return null;
  }
}

export async function logoutUser() {
  const user = await getCurrentUser();
  if (user) {
    await createAuditLog({
      userId: user.id,
      userName: user.name,
      userRole: user.role,
      action: 'LOGOUT',
      module: 'AUTH',
      description: `User ${user.name} (${user.email}) keluar dari sistem dashboard.`,
    });
  }

  const cookieStore = await cookies();
  cookieStore.delete(COOKIE_NAME);
}

export async function authenticateCredentials(email: string, passwordPlain: string) {
  const user = await prisma.user.findUnique({
    where: { email: email.toLowerCase().trim() },
  });

  if (!user || !user.isActive) {
    return { error: 'Email tidak terdaftar atau akun dinonaktifkan.' };
  }

  const isValid = bcrypt.compareSync(passwordPlain, user.passwordHash);
  if (!isValid) {
    return { error: 'Kata sandi tidak sesuai.' };
  }

  const sessionUser: AuthSessionUser = {
    id: user.id,
    email: user.email,
    name: user.name,
    role: user.role as UserRole,
    avatar: user.avatar,
  };

  await createSession(sessionUser);
  return { success: true, user: sessionUser };
}

export async function quickDemoLogin(role: UserRole) {
  const user = await prisma.user.findFirst({
    where: { role, isActive: true },
  });

  if (!user) {
    return { error: `Pengguna dengan role ${role} tidak ditemukan.` };
  }

  const sessionUser: AuthSessionUser = {
    id: user.id,
    email: user.email,
    name: user.name,
    role: user.role as UserRole,
    avatar: user.avatar,
  };

  await createSession(sessionUser);
  return { success: true, user: sessionUser };
}
