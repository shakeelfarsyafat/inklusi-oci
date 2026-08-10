import React from 'react';
import Link from 'next/link';
import { prisma } from '@/lib/db';
import { PublicLayout } from '@/components/layout/PublicLayout';
import {
  BookOpen,
  Search,
  Clock,
  ArrowRight,
  HelpCircle,
  Sparkles,
  CheckCircle2,
  FileText,
  Lightbulb,
  Layers,
} from 'lucide-react';

export const revalidate = 0;

export const metadata = {
  title: 'Pusat Pengetahuan & Artikel Inklusi | OCI',
  description: 'Artikel edukasi, panduan interaksi ramah disabilitas, regulasi, dan FAQ inklusi sosial di Cirebon.',
};

const CATEGORIES = [
  'Semua Kategori',
  'Panduan Etika',
  'Aksesibilitas',
  'Kesehatan & Terapi',
  'Kewirausahaan',
  'Pendidikan Inklusi',
  'Hak & Regulasi',
];

const FAQS = [
  {
    id: 'faq-1',
    question: 'Apa saja ragam disabilitas yang didampingi oleh Oemah Cherbon Inklusi?',
    answer: 'OCI mendampingi seluruh ragam disabilitas sesuai UU No. 8/2016: Disabilitas Fisik (daksa/pengguna kursi roda), Disabilitas Sensorik (Netra & Rungu/Wicara), Disabilitas Intelektual (Down Syndrome, lambat belajar), dan Disabilitas Mental (psikososial).',
  },
  {
    id: 'faq-2',
    question: 'Bagaimana cara mengajukan permohonan pendampingan hukum atau sosial?',
    answer: 'Masyarakat dapat mengisi formulir permohonan pendampingan di menu Layanan ➔ Pendampingan, atau menghubungi kontak hotline sekretariat OCI. Seluruh proses tidak dipungut biaya (pro bono) dan data pemohon dijamin kerahasiaannya.',
  },
  {
    id: 'faq-3',
    question: 'Apakah masyarakat umum bisa bergabung menjadi relawan OCI?',
    answer: 'Ya, terbuka luas bagi pelajar, mahasiswa, profesional, dan masyarakat umum di Cirebon maupun luar kota. Anda dapat mendaftar melalui menu Layanan ➔ Kontribusi ➔ Pendaftaran Relawan.',
  },
  {
    id: 'faq-4',
    question: 'Bagaimana cara memesan produk karya wirausaha disabilitas binaan OCI?',
    answer: 'Anda dapat menjelajahi etalase di halaman Karya & UMKM, lalu klik tombol "Pesan via WhatsApp" untuk langsung terhubung dengan pelaku usaha binaan.',
  },
];

export default async function PengetahuanPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; search?: string }>;
}) {
  const resolvedParams = await searchParams;
  const selectedCategory = resolvedParams?.category || 'Semua Kategori';
  const searchQuery = resolvedParams?.search || '';

  const whereClause: any = { status: 'PUBLISHED' };
  if (selectedCategory !== 'Semua Kategori') {
    whereClause.category = selectedCategory;
  }
  if (searchQuery) {
    whereClause.OR = [
      { title: { contains: searchQuery } },
      { summary: { contains: searchQuery } },
      { content: { contains: searchQuery } },
    ];
  }

  const articles = await prisma.article.findMany({
    where: whereClause,
    orderBy: { createdAt: 'desc' },
  });

  return (
    <PublicLayout>
      {/* 1. HERO BANNER WITH AMBIENT ANIMATION & VIBRANT GRADIENTS */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#0F766E] via-[#0d635d] to-[#172033] text-white py-16 lg:py-24">
        <div className="absolute top-0 right-0 w-80 h-80 bg-[#2563EB]/25 rounded-full blur-3xl pointer-events-none animate-pulse-slow" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#F4B942]/20 rounded-full blur-3xl pointer-events-none animate-float" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4 relative z-10">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-[#F4B942] text-xs font-black tracking-wider uppercase shadow-md animate-float">
            <Sparkles className="w-3.5 h-3.5 text-[#F4B942]" />
            <span>Literasi & Pusat Edukasi</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white leading-tight">
            Pusat Pengetahuan & <span className="text-[#F4B942] underline decoration-[#2563EB]/50 underline-offset-8">Artikel Inklusi</span>
          </h1>

          <p className="text-sm sm:text-base text-slate-200 max-w-2xl mx-auto leading-relaxed">
            Materi edukasi, panduan praktis etika berinteraksi dengan disabilitas, standar fasilitas aksesibel, dan wawasan pemenuhan hak asasi.
          </p>
        </div>
      </section>

      {/* 2. CATEGORY CHIPS & SEARCH */}
      <section className="py-12 bg-[#F8FAF7] min-h-[60vh]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Category Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2">
            {CATEGORIES.map((cat) => {
              const isActive = (selectedCategory === cat) || (!selectedCategory && cat === 'Semua Kategori');
              return (
                <Link
                  key={cat}
                  href={cat === 'Semua Kategori' ? '/pengetahuan' : `/pengetahuan?category=${encodeURIComponent(cat)}`}
                  className={`px-4 py-2 rounded-2xl text-xs font-bold transition-all ${
                    isActive
                      ? 'bg-[#0F766E] text-white shadow-md shadow-[#0F766E]/25 scale-105'
                      : 'bg-white border border-slate-200 text-[#172033] hover:bg-slate-100'
                  }`}
                >
                  {cat}
                </Link>
              );
            })}
          </div>

          {/* Articles Grid */}
          {articles.length === 0 ? (
            <div className="p-12 bg-white rounded-3xl border border-slate-200 text-center space-y-3 max-w-md mx-auto shadow-xs">
              <BookOpen className="w-8 h-8 text-slate-300 mx-auto" />
              <h3 className="text-base font-bold text-[#172033]">Belum ada artikel ditemukan</h3>
              <p className="text-xs text-slate-500">Coba pilih kategori lain atau reset kata kunci pencarian.</p>
              <Link href="/pengetahuan" className="inline-block text-xs font-bold text-[#0F766E] hover:underline">
                Lihat Semua Artikel
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {articles.map((art: any) => (
                <div
                  key={art.id}
                  className="bg-[#FFFFFF] rounded-3xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between group"
                >
                  <div className="p-6 sm:p-7 space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-black uppercase tracking-wider text-[#0F766E] bg-[#0F766E]/10 px-2.5 py-1 rounded-lg">
                        {art.category}
                      </span>
                      <span className="text-xs font-semibold text-slate-400 flex items-center">
                        <Clock className="w-3.5 h-3.5 mr-1 text-[#2563EB]" />
                        {art.readingTime} Menit Baca
                      </span>
                    </div>

                    <h3 className="text-lg font-black text-[#172033] leading-snug group-hover:text-[#0F766E] transition-colors">
                      {art.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-slate-600 line-clamp-3 leading-relaxed">
                      {art.summary}
                    </p>
                  </div>

                  <div className="px-6 sm:px-7 pb-6 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                    <span className="text-slate-400 font-medium">
                      {new Date(art.createdAt).toLocaleDateString('id-ID', {
                        day: 'numeric',
                        month: 'short',
                        year: 'numeric',
                      })}
                    </span>
                    <Link
                      href={`/pengetahuan/${art.slug}`}
                      className="font-black text-[#0F766E] hover:text-[#0b5953] flex items-center group-hover:translate-x-0.5 transition-transform"
                    >
                      Baca Artikel <ArrowRight className="w-3.5 h-3.5 ml-1" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* 3. FAQ INTERAKTIF SECTION */}
          <div className="pt-12 border-t border-slate-200/80 space-y-8">
            <div className="text-center max-w-2xl mx-auto space-y-2">
              <span className="text-xs font-black uppercase tracking-widest text-[#2563EB] bg-[#2563EB]/10 px-3 py-1 rounded-full">
                Tanya Jawab
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-[#172033]">
                Pertanyaan yang Sering Diajukan (FAQ)
              </h2>
              <p className="text-xs sm:text-sm text-slate-600">
                Informasi cepat mengenai ragam disabilitas, program OCI, dan cara mengakses layanan.
              </p>
            </div>

            <div className="max-w-3xl mx-auto space-y-4">
              {FAQS.map((faq) => (
                <details
                  key={faq.id}
                  className="group bg-[#FFFFFF] rounded-2xl border border-slate-200/90 shadow-2xs p-5 transition-all duration-200 open:border-[#0F766E]/40 open:shadow-md"
                >
                  <summary className="font-black text-sm text-[#172033] flex items-center justify-between cursor-pointer list-none select-none group-hover:text-[#0F766E] transition-colors">
                    <span className="flex items-center space-x-3">
                      <HelpCircle className="w-4 h-4 text-[#0F766E] shrink-0" />
                      <span>{faq.question}</span>
                    </span>
                    <span className="text-slate-400 group-open:rotate-180 transition-transform text-lg ml-2 shrink-0">
                      ▾
                    </span>
                  </summary>
                  <p className="text-xs sm:text-sm text-slate-600 mt-3 pt-3 border-t border-slate-100 leading-relaxed pl-7">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}
