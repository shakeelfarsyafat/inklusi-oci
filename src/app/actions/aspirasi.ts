'use server';

import { prisma } from '@/lib/db';
import { generateAspirasiTicket } from '@/lib/ticket';
import { createAuditLog } from '@/lib/audit';

export interface AspirasiFormInput {
  name: string;
  email?: string;
  phone: string;
  location: string;
  category: string;
  description: string;
  isContactable: boolean;
}

export async function submitAspirasiAction(formData: AspirasiFormInput) {
  try {
    if (!formData.name || !formData.phone || !formData.category || !formData.description) {
      return { error: 'Mohon lengkapi semua kolom yang wajib diisi.' };
    }

    const ticketCode = await generateAspirasiTicket();

    const report = await prisma.advocacyReport.create({
      data: {
        ticketCode,
        name: formData.name.trim(),
        email: formData.email?.trim() || null,
        phone: formData.phone.trim(),
        location: formData.location.trim() || 'Kabupaten Cirebon',
        category: formData.category,
        description: formData.description.trim(),
        isContactable: formData.isContactable,
        status: 'RECEIVED',
      },
    });

    await createAuditLog({
      action: 'CREATE',
      module: 'ADVOCACY',
      description: `Laporan aspirasi publik baru diajukan dengan nomor tiket ${ticketCode} (${formData.category}).`,
    });

    return { success: true, ticketCode: report.ticketCode };
  } catch (error) {
    console.error('Error submitting aspirasi:', error);
    return { error: 'Terjadi kesalahan pada server saat memproses aspirasi. Silakan coba kembali.' };
  }
}

export async function trackAspirasiAction(ticketCode: string) {
  try {
    const report = await prisma.advocacyReport.findUnique({
      where: { ticketCode: ticketCode.trim().toUpperCase() },
      select: {
        ticketCode: true,
        category: true,
        location: true,
        status: true,
        createdAt: true,
        adminNotes: true,
      },
    });

    if (!report) {
      return { error: `Nomor tiket "${ticketCode}" tidak ditemukan dalam sistem.` };
    }

    return { success: true, report };
  } catch (error) {
    console.error('Error tracking aspirasi:', error);
    return { error: 'Gagal melakukan pelacakan tiket.' };
  }
}
