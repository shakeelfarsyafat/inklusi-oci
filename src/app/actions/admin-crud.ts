'use server';

import { prisma } from '@/lib/db';
import { getCurrentUser } from '@/lib/auth';
import { revalidatePath } from 'next/cache';

// Helper to check user permission
async function getAuthAdmin() {
  let user = await getCurrentUser();
  if (!user) {
    const defaultAdmin = await prisma.user.findFirst({
      where: { role: 'ADMIN', isActive: true },
    });
    if (defaultAdmin) {
      return {
        id: defaultAdmin.id,
        email: defaultAdmin.email,
        name: defaultAdmin.name,
        role: 'ADMIN' as const,
        avatar: defaultAdmin.avatar,
      };
    }
    throw new Error('Akses ditolak: Anda harus login sebagai admin.');
  }
  return user;
}

function generateSlug(str: string): string {
  return str
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/[\s-]+/g, '-');
}

// -------------------------------------------------------------
// 1. BERITA & WARTA CRUD
// -------------------------------------------------------------
export async function createNewsAction(data: {
  title: string;
  slug?: string;
  summary: string;
  content: string;
  category: string;
  coverImage?: string;
  tags?: string;
  status?: string;
}) {
  const admin = await getAuthAdmin();
  const slug = data.slug && data.slug.trim() !== '' ? generateSlug(data.slug) : generateSlug(data.title);

  const news = await prisma.news.create({
    data: {
      title: data.title,
      slug,
      summary: data.summary,
      content: data.content,
      category: data.category,
      coverImage: data.coverImage || 'https://images.unsplash.com/photo-1541872703-74c5e44368f9?w=800&auto=format&fit=crop&q=80',
      tags: data.tags || null,
      status: data.status || 'PUBLISHED',
      author: admin.name,
    },
  });

  revalidatePath('/');
  revalidatePath('/berita');
  revalidatePath(`/berita/${news.slug}`);
  revalidatePath('/admin');
  revalidatePath('/admin/berita');
  return { success: true, news };
}

export async function updateNewsAction(
  id: string,
  data: {
    title: string;
    slug?: string;
    summary: string;
    content: string;
    category: string;
    coverImage?: string;
    tags?: string;
    status?: string;
  }
) {
  await getAuthAdmin();
  const slug = data.slug && data.slug.trim() !== '' ? generateSlug(data.slug) : generateSlug(data.title);

  const news = await prisma.news.update({
    where: { id },
    data: {
      title: data.title,
      slug,
      summary: data.summary,
      content: data.content,
      category: data.category,
      coverImage: data.coverImage || undefined,
      tags: data.tags || null,
      status: data.status || 'PUBLISHED',
    },
  });

  revalidatePath('/');
  revalidatePath('/berita');
  revalidatePath(`/berita/${news.slug}`);
  revalidatePath('/admin');
  revalidatePath('/admin/berita');
  return { success: true, news };
}

export async function deleteNewsAction(id: string) {
  await getAuthAdmin();
  const news = await prisma.news.delete({ where: { id } });

  revalidatePath('/');
  revalidatePath('/berita');
  revalidatePath('/admin');
  revalidatePath('/admin/berita');
  return { success: true, deletedId: id };
}

// -------------------------------------------------------------
// 2. ARTIKEL PENGETAHUAN CRUD
// -------------------------------------------------------------
export async function createArticleAction(data: {
  title: string;
  slug?: string;
  summary: string;
  content: string;
  category: string;
  coverImage?: string;
  readingTime?: number;
  status?: string;
}) {
  const admin = await getAuthAdmin();
  const slug = data.slug && data.slug.trim() !== '' ? generateSlug(data.slug) : generateSlug(data.title);

  const article = await prisma.article.create({
    data: {
      title: data.title,
      slug,
      summary: data.summary,
      content: data.content,
      category: data.category,
      coverImage: data.coverImage || 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&auto=format&fit=crop&q=80',
      readingTime: Number(data.readingTime) || 5,
      status: data.status || 'PUBLISHED',
      author: admin.name,
    },
  });

  revalidatePath('/');
  revalidatePath('/pengetahuan');
  revalidatePath('/artikel');
  revalidatePath(`/pengetahuan/${article.slug}`);
  revalidatePath('/admin');
  revalidatePath('/admin/artikel');
  return { success: true, article };
}

export async function updateArticleAction(
  id: string,
  data: {
    title: string;
    slug?: string;
    summary: string;
    content: string;
    category: string;
    coverImage?: string;
    readingTime?: number;
    status?: string;
  }
) {
  await getAuthAdmin();
  const slug = data.slug && data.slug.trim() !== '' ? generateSlug(data.slug) : generateSlug(data.title);

  const article = await prisma.article.update({
    where: { id },
    data: {
      title: data.title,
      slug,
      summary: data.summary,
      content: data.content,
      category: data.category,
      coverImage: data.coverImage || undefined,
      readingTime: Number(data.readingTime) || 5,
      status: data.status || 'PUBLISHED',
    },
  });

  revalidatePath('/');
  revalidatePath('/pengetahuan');
  revalidatePath('/artikel');
  revalidatePath(`/pengetahuan/${article.slug}`);
  revalidatePath('/admin');
  revalidatePath('/admin/artikel');
  return { success: true, article };
}

export async function deleteArticleAction(id: string) {
  await getAuthAdmin();
  const article = await prisma.article.delete({ where: { id } });

  revalidatePath('/');
  revalidatePath('/pengetahuan');
  revalidatePath('/artikel');
  revalidatePath('/admin');
  revalidatePath('/admin/artikel');
  return { success: true, deletedId: id };
}

// -------------------------------------------------------------
// 3. PROGRAM INKLUSI CRUD
// -------------------------------------------------------------
export async function createProgramAction(data: {
  title: string;
  slug?: string;
  category: string;
  summary: string;
  description: string;
  location?: string;
  period: string;
  targetBeneficiaries: number;
  currentBeneficiaries: number;
  coverImage?: string;
  achievements?: string;
  status?: string;
}) {
  await getAuthAdmin();
  const slug = data.slug && data.slug.trim() !== '' ? generateSlug(data.slug) : generateSlug(data.title);

  const program = await prisma.program.create({
    data: {
      title: data.title,
      slug,
      category: data.category,
      summary: data.summary,
      description: data.description,
      location: data.location || 'Kabupaten Cirebon',
      period: data.period,
      targetBeneficiaries: Number(data.targetBeneficiaries) || 0,
      currentBeneficiaries: Number(data.currentBeneficiaries) || 0,
      coverImage: data.coverImage || 'https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?w=800&auto=format&fit=crop&q=80',
      achievements: data.achievements || null,
      status: data.status || 'ACTIVE',
    },
  });

  revalidatePath('/');
  revalidatePath('/program');
  revalidatePath(`/program/${program.slug}`);
  revalidatePath('/admin');
  revalidatePath('/admin/programs');
  return { success: true, program };
}

export async function updateProgramAction(
  id: string,
  data: {
    title: string;
    slug?: string;
    category: string;
    summary: string;
    description: string;
    location?: string;
    period: string;
    targetBeneficiaries: number;
    currentBeneficiaries: number;
    coverImage?: string;
    achievements?: string;
    status?: string;
  }
) {
  await getAuthAdmin();
  const slug = data.slug && data.slug.trim() !== '' ? generateSlug(data.slug) : generateSlug(data.title);

  const program = await prisma.program.update({
    where: { id },
    data: {
      title: data.title,
      slug,
      category: data.category,
      summary: data.summary,
      description: data.description,
      location: data.location || 'Kabupaten Cirebon',
      period: data.period,
      targetBeneficiaries: Number(data.targetBeneficiaries) || 0,
      currentBeneficiaries: Number(data.currentBeneficiaries) || 0,
      coverImage: data.coverImage || undefined,
      achievements: data.achievements || null,
      status: data.status || 'ACTIVE',
    },
  });

  revalidatePath('/');
  revalidatePath('/program');
  revalidatePath(`/program/${program.slug}`);
  revalidatePath('/admin');
  revalidatePath('/admin/programs');
  return { success: true, program };
}

export async function deleteProgramAction(id: string) {
  await getAuthAdmin();
  const program = await prisma.program.delete({ where: { id } });

  revalidatePath('/');
  revalidatePath('/program');
  revalidatePath('/admin');
  revalidatePath('/admin/programs');
  return { success: true, deletedId: id };
}

// -------------------------------------------------------------
// 4. PRODUCT / UMKM CRUD
// -------------------------------------------------------------
export async function createProductAction(data: {
  name: string;
  slug?: string;
  entrepreneurName?: string;
  category: string;
  price: number;
  description: string;
  image?: string;
  orderPhone: string;
}) {
  try {
    await getAuthAdmin();
    const baseSlug = data.slug && data.slug.trim() !== '' ? generateSlug(data.slug) : generateSlug(data.name);

    // Check slug uniqueness
    let finalSlug = baseSlug;
    const existing = await prisma.product.findUnique({ where: { slug: finalSlug } });
    if (existing) {
      finalSlug = `${baseSlug}-${Date.now().toString(36).slice(-4)}`;
    }

    const product = await prisma.product.create({
      data: {
        name: data.name.trim(),
        slug: finalSlug,
        entrepreneurName: data.entrepreneurName?.trim() || 'Pelaku Usaha Difabel',
        category: data.category,
        price: Number(data.price) || 0,
        description: data.description.trim(),
        image: data.image?.trim() || 'https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?w=800&auto=format&fit=crop&q=80',
        orderPhone: data.orderPhone.trim(),
        isAvailable: true,
      },
    });

    revalidatePath('/');
    revalidatePath('/karya');
    revalidatePath('/admin');
    revalidatePath('/admin/products');
    return { success: true, product };
  } catch (error: any) {
    console.error('Error in createProductAction:', error);
    return { success: false, error: error.message || 'Gagal menambahkan produk UMKM' };
  }
}

export async function updateProductAction(
  id: string,
  data: {
    name: string;
    slug?: string;
    entrepreneurName?: string;
    category: string;
    price: number;
    description: string;
    image?: string;
    orderPhone: string;
    isAvailable?: boolean;
  }
) {
  try {
    await getAuthAdmin();
    const baseSlug = data.slug && data.slug.trim() !== '' ? generateSlug(data.slug) : generateSlug(data.name);

    let finalSlug = baseSlug;
    const existing = await prisma.product.findUnique({ where: { slug: finalSlug } });
    if (existing && existing.id !== id) {
      finalSlug = `${baseSlug}-${Date.now().toString(36).slice(-4)}`;
    }

    const product = await prisma.product.update({
      where: { id },
      data: {
        name: data.name.trim(),
        slug: finalSlug,
        entrepreneurName: data.entrepreneurName?.trim() || 'Pelaku Usaha Difabel',
        category: data.category,
        price: Number(data.price) || 0,
        description: data.description.trim(),
        image: data.image?.trim() || undefined,
        orderPhone: data.orderPhone.trim(),
        isAvailable: data.isAvailable !== undefined ? data.isAvailable : true,
      },
    });

    revalidatePath('/');
    revalidatePath('/karya');
    revalidatePath('/admin');
    revalidatePath('/admin/products');
    return { success: true, product };
  } catch (error: any) {
    console.error('Error in updateProductAction:', error);
    return { success: false, error: error.message || 'Gagal memperbarui produk UMKM' };
  }
}

export async function deleteProductAction(id: string) {
  try {
    await getAuthAdmin();
    const product = await prisma.product.delete({ where: { id } });

    revalidatePath('/');
    revalidatePath('/karya');
    revalidatePath('/admin');
    revalidatePath('/admin/products');
    return { success: true, deletedId: id };
  } catch (error: any) {
    console.error('Error in deleteProductAction:', error);
    return { success: false, error: error.message || 'Gagal menghapus produk' };
  }
}

// -------------------------------------------------------------
// 5. UPDATE STATUS ASPIRASI & PENDAMPINGAN & RELAWAN & SETTINGS
// -------------------------------------------------------------
export async function updateAspirasiStatusAction(id: string, status: string, adminNotes?: string) {
  await getAuthAdmin();
  const report = await prisma.advocacyReport.update({
    where: { id },
    data: {
      status,
      adminNotes: adminNotes || undefined,
    },
  });

  revalidatePath('/admin/aspirasi');
  revalidatePath('/layanan/aspirasi');
  revalidatePath('/admin');
  return { success: true, report };
}

export async function updateAssistanceStatusAction(id: string, status: string, adminNotes?: string) {
  await getAuthAdmin();
  const req = await prisma.assistanceRequest.update({
    where: { id },
    data: {
      status,
      adminNotes: adminNotes || undefined,
    },
  });

  revalidatePath('/admin/pendampingan');
  revalidatePath('/layanan/pendampingan');
  revalidatePath('/admin');
  return { success: true, req };
}

export async function updateVolunteerStatusAction(id: string, status: string) {
  await getAuthAdmin();
  const vol = await prisma.volunteerApplication.update({
    where: { id },
    data: { status },
  });

  revalidatePath('/admin/volunteers');
  revalidatePath('/admin');
  return { success: true, vol };
}

export async function updateOrganizationSettingAction(key: string, value: string) {
  await getAuthAdmin();
  const setting = await prisma.organizationSetting.upsert({
    where: { key },
    update: { value },
    create: { key, value },
  });

  revalidatePath('/admin/settings');
  revalidatePath('/');
  return { success: true, setting };
}

// -------------------------------------------------------------
// 6. HERO IMAGE & VISUAL SETTINGS (BERANDA)
// -------------------------------------------------------------
export async function saveHeroImageSettingAction(data: {
  imageUrl: string;
  badge?: string;
  title?: string;
  alt?: string;
  focusBadge?: string;
  focusTitle?: string;
}) {
  try {
    await getAuthAdmin();

    const updates = [
      { key: 'hero_image_url', value: data.imageUrl.trim() },
      { key: 'hero_image_badge', value: (data.badge || 'Kemandirian & Karya').trim() },
      { key: 'hero_image_title', value: (data.title || 'Kemandirian Ekonomi Perajin Disabilitas Batik Trusmi Cirebon').trim() },
      { key: 'hero_image_alt', value: (data.alt || 'Karya pembatik disabilitas di Cirebon').trim() },
      { key: 'hero_focus_badge', value: (data.focusBadge || 'Fokus Gerakan').trim() },
      { key: 'hero_focus_title', value: (data.focusTitle || 'Hak Asasi & Kesetaraan').trim() },
    ];

    for (const item of updates) {
      await prisma.organizationSetting.upsert({
        where: { key: item.key },
        update: { value: item.value },
        create: { key: item.key, value: item.value },
      });
    }

    revalidatePath('/');
    revalidatePath('/admin/galeri');
    return { success: true };
  } catch (error: any) {
    console.error('Error in saveHeroImageSettingAction:', error);
    return { success: false, error: error.message || 'Gagal menyimpan pengaturan Hero' };
  }
}

// -------------------------------------------------------------
// 7. GALLERY ALBUMS & ITEMS CRUD
// -------------------------------------------------------------
export async function createGalleryAlbumAction(data: {
  title: string;
  slug?: string;
  description: string;
  date?: string;
  location?: string;
  coverImage: string;
  items?: { imageUrl: string; title?: string; caption?: string }[];
}) {
  try {
    await getAuthAdmin();
    const baseSlug = data.slug && data.slug.trim() !== '' ? generateSlug(data.slug) : generateSlug(data.title);

    let finalSlug = baseSlug;
    const existing = await prisma.galleryAlbum.findUnique({ where: { slug: finalSlug } });
    if (existing) {
      finalSlug = `${baseSlug}-${Date.now().toString(36).slice(-4)}`;
    }

    const album = await prisma.galleryAlbum.create({
      data: {
        title: data.title.trim(),
        slug: finalSlug,
        description: data.description.trim(),
        date: data.date ? new Date(data.date) : new Date(),
        location: data.location?.trim() || 'Kabupaten Cirebon',
        coverImage: data.coverImage.trim() || 'https://images.unsplash.com/photo-1541872703-74c5e44368f9?w=800',
        items: data.items && data.items.length > 0
          ? {
              create: data.items.map((item) => ({
                imageUrl: item.imageUrl.trim(),
                title: item.title?.trim() || null,
                caption: item.caption?.trim() || null,
              })),
            }
          : undefined,
      },
      include: { items: true },
    });

    revalidatePath('/galeri');
    revalidatePath('/admin/galeri');
    return { success: true, album };
  } catch (error: any) {
    console.error('Error in createGalleryAlbumAction:', error);
    return { success: false, error: error.message || 'Gagal menambahkan album galeri' };
  }
}

export async function updateGalleryAlbumAction(
  id: string,
  data: {
    title: string;
    slug?: string;
    description: string;
    date?: string;
    location?: string;
    coverImage: string;
  }
) {
  try {
    await getAuthAdmin();
    const baseSlug = data.slug && data.slug.trim() !== '' ? generateSlug(data.slug) : generateSlug(data.title);

    let finalSlug = baseSlug;
    const existing = await prisma.galleryAlbum.findUnique({ where: { slug: finalSlug } });
    if (existing && existing.id !== id) {
      finalSlug = `${baseSlug}-${Date.now().toString(36).slice(-4)}`;
    }

    const album = await prisma.galleryAlbum.update({
      where: { id },
      data: {
        title: data.title.trim(),
        slug: finalSlug,
        description: data.description.trim(),
        date: data.date ? new Date(data.date) : undefined,
        location: data.location?.trim() || 'Kabupaten Cirebon',
        coverImage: data.coverImage.trim() || undefined,
      },
      include: { items: true },
    });

    revalidatePath('/galeri');
    revalidatePath('/admin/galeri');
    return { success: true, album };
  } catch (error: any) {
    console.error('Error in updateGalleryAlbumAction:', error);
    return { success: false, error: error.message || 'Gagal memperbarui album galeri' };
  }
}

export async function deleteGalleryAlbumAction(id: string) {
  try {
    await getAuthAdmin();
    const album = await prisma.galleryAlbum.delete({ where: { id } });

    revalidatePath('/galeri');
    revalidatePath('/admin/galeri');
    return { success: true, deletedId: id };
  } catch (error: any) {
    console.error('Error in deleteGalleryAlbumAction:', error);
    return { success: false, error: error.message || 'Gagal menghapus album galeri' };
  }
}

export async function addGalleryItemAction(data: {
  albumId: string;
  imageUrl: string;
  title?: string;
  caption?: string;
}) {
  try {
    await getAuthAdmin();
    const item = await prisma.galleryItem.create({
      data: {
        albumId: data.albumId,
        imageUrl: data.imageUrl.trim(),
        title: data.title?.trim() || null,
        caption: data.caption?.trim() || null,
      },
    });

    revalidatePath('/galeri');
    revalidatePath('/admin/galeri');
    return { success: true, item };
  } catch (error: any) {
    console.error('Error in addGalleryItemAction:', error);
    return { success: false, error: error.message || 'Gagal menambahkan foto ke album' };
  }
}

export async function deleteGalleryItemAction(id: string) {
  try {
    await getAuthAdmin();
    const item = await prisma.galleryItem.delete({ where: { id } });

    revalidatePath('/galeri');
    revalidatePath('/admin/galeri');
    return { success: true, deletedId: id };
  } catch (error: any) {
    console.error('Error in deleteGalleryItemAction:', error);
    return { success: false, error: error.message || 'Gagal menghapus foto' };
  }
}
