'use server';

import { prisma } from '@/lib/db';
import { createAuditLog } from '@/lib/audit';

export interface PartnershipFormInput {
  organizationName: string;
  picName: string;
  email: string;
  phone: string;
  partnershipType: string;
  message: string;
}

export async function submitPartnershipAction(data: PartnershipFormInput) {
  try {
    if (!data.organizationName || !data.picName || !data.email || !data.phone || !data.message) {
      return { error: 'Mohon lengkapi seluruh kolom yang wajib diisi.' };
    }

    const request = await prisma.partnershipRequest.create({
      data: {
        organizationName: data.organizationName.trim(),
        picName: data.picName.trim(),
        email: data.email.trim(),
        phone: data.phone.trim(),
        partnershipType: data.partnershipType || 'Program Bersama',
        message: data.message.trim(),
        status: 'PENDING',
      },
    });

    await createAuditLog({
      action: 'CREATE',
      module: 'PARTNER',
      description: `Pengajuan kemitraan baru dari ${data.organizationName} (PIC: ${data.picName}).`,
    });

    return { success: true, id: request.id };
  } catch (error) {
    console.error('Error submitting partnership request:', error);
    return { error: 'Terjadi kesalahan sistem saat mengirimkan proposal kemitraan.' };
  }
}
