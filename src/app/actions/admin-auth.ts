'use server';

import { authenticateCredentials, quickDemoLogin, logoutUser } from '@/lib/auth';
import { UserRole } from '@/lib/types';
import { redirect } from 'next/navigation';

export async function loginAction(formData: FormData) {
  const email = formData.get('email') as string;
  const password = formData.get('password') as string;

  if (!email || !password) {
    return { error: 'Email dan kata sandi wajib diisi.' };
  }

  const res = await authenticateCredentials(email, password);
  if (res.error) {
    return { error: res.error };
  }

  return { success: true };
}

export async function demoLoginAction(role: UserRole) {
  const res = await quickDemoLogin(role);
  if (res.error) {
    return { error: res.error };
  }
  return { success: true };
}

export async function handleLogoutAction() {
  await logoutUser();
  redirect('/admin/login');
}
