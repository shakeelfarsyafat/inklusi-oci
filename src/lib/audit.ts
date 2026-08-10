import { prisma } from './db';

export interface LogAuditParams {
  userId?: string | null;
  userName?: string | null;
  userRole?: string | null;
  action: 'LOGIN' | 'LOGOUT' | 'CREATE' | 'UPDATE' | 'DELETE' | 'STATUS_CHANGE' | 'EXPORT' | 'SETTINGS_CHANGE';
  module: 'NEWS' | 'ARTICLE' | 'PROGRAM' | 'EVENT' | 'ADVOCACY' | 'ASSISTANCE' | 'UMKM' | 'VOLUNTEER' | 'PARTNER' | 'DONATION' | 'SYSTEM' | 'AUTH';
  description: string;
  ipAddress?: string | null;
}

export async function createAuditLog(params: LogAuditParams) {
  try {
    return await prisma.auditLog.create({
      data: {
        userId: params.userId || null,
        userName: params.userName || 'Sistem / Anonim',
        userRole: params.userRole || 'SYSTEM',
        action: params.action,
        module: params.module,
        description: params.description,
        ipAddress: params.ipAddress || '127.0.0.1',
      },
    });
  } catch (error) {
    console.error('Gagal mencatat audit log:', error);
  }
}
