import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Memulai pembersihan data dummy & inisialisasi awal database OCI...');

  // Bersihkan seluruh data dummy di database
  await prisma.auditLog.deleteMany();
  await prisma.user.deleteMany();
  await prisma.news.deleteMany();
  await prisma.article.deleteMany();
  await prisma.program.deleteMany();
  await prisma.event.deleteMany();
  await prisma.product.deleteMany();
  await prisma.entrepreneur.deleteMany();
  await prisma.advocacyReport.deleteMany();
  await prisma.assistanceRequest.deleteMany();
  await prisma.regulation.deleteMany();
  await prisma.volunteerApplication.deleteMany();
  await prisma.partnershipRequest.deleteMany();
  await prisma.donationCampaign.deleteMany();
  await prisma.financialReport.deleteMany();
  await prisma.galleryItem.deleteMany();
  await prisma.galleryAlbum.deleteMany();
  await prisma.inclusionPlace.deleteMany();
  await prisma.organizationSetting.deleteMany();

  const passwordHash = bcrypt.hashSync('admin123', 10);

  // 1. Single Administrator User Resmi
  const adminUser = await prisma.user.create({
    data: {
      email: 'admin@oci.org',
      name: 'Administrator OCI',
      passwordHash,
      role: 'ADMIN',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    },
  });

  // 2. Pengaturan Dasar Organisasi (Default Configuration)
  await prisma.organizationSetting.createMany({
    data: [
      { key: 'org_name', value: 'Oemah Cherbon Inklusi', description: 'Nama resmi organisasi' },
      { key: 'org_tagline', value: 'Membangun Cirebon yang Inklusif', description: 'Tagline utama' },
      { key: 'org_subtagline', value: 'Bersama Mendorong Kesetaraan, Pemberdayaan, dan Pemenuhan Hak.', description: 'Tagline alternatif' },
      { key: 'org_description', value: 'Oemah Cherbon Inklusi merupakan organisasi yang bergerak dalam pemberdayaan, pendampingan, dan advokasi penyandang disabilitas untuk mewujudkan masyarakat Cirebon yang inklusif, setara, dan berkeadilan.', description: 'Deskripsi singkat profil' },
      { key: 'org_address', value: 'Jl. R. Dewi Sartika No. 18, Sumber, Kabupaten Cirebon, Jawa Barat 45611', description: 'Alamat kantor sekretariat' },
      { key: 'org_email', value: 'halo@oemahcherboninklusi.org', description: 'Email resmi OCI' },
      { key: 'org_whatsapp', value: '+62 821-2345-6789', description: 'Nomor WhatsApp Hotline & Layanan' },
      { key: 'stat_programs_count', value: '0', description: 'Jumlah total program' },
      { key: 'stat_events_count', value: '0', description: 'Jumlah kegiatan terlaksana' },
      { key: 'stat_beneficiaries_count', value: '0', description: 'Jumlah penerima manfaat' },
      { key: 'stat_volunteers_count', value: '0', description: 'Jumlah relawan aktif' },
      { key: 'stat_partners_count', value: '0', description: 'Jumlah mitra strategis' },
    ],
  });

  console.log('✅ Pembersihan selesai! Database Oemah Cherbon Inklusi kini bersih dan siap diisi oleh Admin.');
}

main()
  .catch((e) => {
    console.error('❌ Error during seeding:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
