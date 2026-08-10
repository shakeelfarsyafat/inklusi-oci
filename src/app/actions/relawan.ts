'use server';

import { prisma } from '@/lib/db';
import { createAuditLog } from '@/lib/audit';

export interface VolunteerFormInput {
  name: string;
  email: string;
  phone: string;
  domicile: string;
  skills: string[];
  experience?: string;
  interests: string;
  availability: string;
  motivation: string;
}

export async function submitVolunteerAction(data: VolunteerFormInput) {
  try {
    if (!data.name || !data.email || !data.phone || data.skills.length === 0 || !data.motivation) {
      return { error: 'Mohon lengkapi seluruh kolom yang wajib diisi.' };
    }

    const application = await prisma.volunteerApplication.create({
      data: {
        name: data.name.trim(),
        email: data.email.trim(),
        phone: data.phone.trim(),
        domicile: data.domicile.trim() || 'Kabupaten Cirebon',
        skills: data.skills.join(', '),
        experience: data.experience?.trim() || null,
        interests: data.interests || 'Umum',
        availability: data.availability || 'Fleksibel',
        motivation: data.motivation.trim(),
        status: 'NEW',
      },
    });

    await createAuditLog({
      action: 'CREATE',
      module: 'VOLUNTEER',
      description: `Pendaftaran relawan baru oleh ${data.name} (${data.email}).`,
    });

    return { success: true, id: application.id };
  } catch (error) {
    console.error('Error submitting volunteer application:', error);
    return { error: 'Terjadi kesalahan sistem saat mengirimkan pendaftaran.' };
  }
}
