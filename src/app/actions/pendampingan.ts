'use server';

import { prisma } from '@/lib/db';
import { generateAssistanceTicket } from '@/lib/ticket';
import { createAuditLog } from '@/lib/audit';

export interface AssistanceFormInput {
  name: string;
  email?: string;
  phone: string;
  location: string;
  disabilityType: string;
  needsCategory: string;
  description: string;
}

export async function submitAssistanceAction(formData: AssistanceFormInput) {
  try {
    if (!formData.name || !formData.phone || !formData.needsCategory || !formData.description) {
      return { error: 'Mohon lengkapi seluruh kolom yang wajib diisi.' };
    }

    const ticketCode = await generateAssistanceTicket();

    const request = await prisma.assistanceRequest.create({
      data: {
        ticketCode,
        name: formData.name.trim(),
        email: formData.email?.trim() || null,
        phone: formData.phone.trim(),
        location: formData.location.trim() || 'Kabupaten Cirebon',
        disabilityType: formData.disabilityType || 'Disabilitas Umum',
        needsCategory: formData.needsCategory,
        description: formData.description.trim(),
        status: 'SUBMITTED',
        isConfidential: true,
      },
    });

    await createAuditLog({
      action: 'CREATE',
      module: 'ASSISTANCE',
      description: `Permohonan pendampingan kasus baru diajukan dengan nomor tiket ${ticketCode} (${formData.needsCategory}).`,
    });

    return { success: true, ticketCode: request.ticketCode };
  } catch (error) {
    console.error('Error submitting assistance request:', error);
    return { error: 'Terjadi kesalahan sistem saat mengirimkan permohonan. Silakan coba kembali.' };
  }
}
