import React from 'react';
import Link from 'next/link';
import { prisma } from '@/lib/db';
import { PublicLayout } from '@/components/layout/PublicLayout';
import {
  ArrowRight,
  Sparkles,
  HeartHandshake,
  ShieldCheck,
  BookOpen,
  ShoppingBag,
  MapPin,
  Users,
  CheckCircle2,
  Phone,
  FileText,
  Target,
} from 'lucide-react';

export const revalidate = 0; // Dynamic fetch

export default async function HomePage() {
  // Fetch stats and featured items from database
  const [
    programsCount,
    productsCount,
    beneficiariesSetting,
    volunteersCount,
    partnersCount,
    featuredPrograms,
    featuredProducts,
    latestNews,
    heroRawSettings,
  ] = await Promise.all([
    prisma.program.count(),
    prisma.product.count(),
    prisma.organizationSetting.findUnique({ where: { key: 'stat_beneficiaries_count' } }),
    prisma.volunteerApplication.count({ where: { status: 'ACTIVE' } }),
    prisma.partnershipRequest.count({ where: { status: 'ACCEPTED' } }),
    prisma.program.findMany({ take: 3, orderBy: { createdAt: 'desc' } }),
    prisma.product.findMany({
      take: 4,
      orderBy: { createdAt: 'desc' },
    }),
    prisma.news.findMany({
      where: { status: 'PUBLISHED' },
      take: 2,
      orderBy: { publishedAt: 'desc' },
    }),
    prisma.organizationSetting.findMany({
      where: {
        key: {
          in: [
            'hero_image_url',
            'hero_image_badge',
            'hero_image_title',
            'hero_image_alt',
            'hero_focus_badge',
            'hero_focus_title',
          ],
        },
      },
    }),
  ]);

  const totalBeneficiaries = beneficiariesSetting?.value || '1.420+';

  // Hero visual settings map
  const heroSettingMap = Object.fromEntries(heroRawSettings.map((s) => [s.key, s.value]));
  const heroImageUrl =
    heroSettingMap['hero_image_url'] ||
    'https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?w=900&auto=format&fit=crop&q=80';
  const heroImageBadge = heroSettingMap['hero_image_badge'] || 'Kemandirian & Karya';
  const heroImageTitle =
    heroSettingMap['hero_image_title'] ||
    'Kemandirian Ekonomi Perajin Disabilitas Batik Trusmi Cirebon';
  const heroImageAlt =
    heroSettingMap['hero_image_alt'] ||
    'Karya pembatik disabilitas di Cirebon yang sedang memproses motif batik Mega Mendung';
  const heroFocusBadge = heroSettingMap['hero_focus_badge'] || 'Fokus Gerakan';
  const heroFocusTitle = heroSettingMap['hero_focus_title'] || 'Hak Asasi & Kesetaraan';

  return (
    <PublicLayout>
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#0F766E] via-[#0d635d] to-[#172033] text-white py-20 lg:py-28">
        {/* Decorative ambient glows */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#2563EB]/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#F4B942]/15 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 text-[#F4B942] text-xs font-black tracking-wide shadow-xs">
                <Sparkles className="w-3.5 h-3.5 text-[#F4B942]" />
                <span>Gerakan Inklusi Kabupaten Cirebon</span>
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-tight text-white">
                Membangun Cirebon yang{' '}
                <span className="text-[#F4B942] underline decoration-[#2563EB]/50 underline-offset-8">
                  Inklusif
                </span>
              </h1>

              <p className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-2xl mx-auto lg:mx-0">
                Bergerak bersama untuk menciptakan ruang yang setara, memberdayakan potensi penyandang disabilitas, dan mendorong terpenuhinya hak asasi setiap warga secara bermartabat.
              </p>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
                <Link
                  href="/program"
                  className="w-full sm:w-auto inline-flex items-center justify-center px-7 py-3.5 rounded-2xl bg-[#F4B942] hover:bg-[#e0a634] text-[#172033] font-black text-sm transition-all shadow-lg shadow-[#F4B942]/20 hover:scale-102"
                >
                  <span>Lihat Program Inklusi</span>
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
                <Link
                  href="/tentang"
                  className="w-full sm:w-auto inline-flex items-center justify-center px-7 py-3.5 rounded-2xl bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold text-sm transition-all hover:scale-102"
                >
                  Tentang OCI
                </Link>
              </div>

              {/* Quick Trust Highlights */}
              <div className="pt-6 border-t border-white/15 grid grid-cols-3 gap-3 text-left">
                <div>
                  <div className="text-xl sm:text-2xl font-black text-[#F4B942]">100%</div>
                  <div className="text-xs text-teal-200">Aksesibilitas First</div>
                </div>
                <div>
                  <div className="text-xl sm:text-2xl font-black text-white">5+ Pilar</div>
                  <div className="text-xs text-teal-200">Pemberdayaan Terpadu</div>
                </div>
                <div>
                  <div className="text-xl sm:text-2xl font-black text-white">Cirebon</div>
                  <div className="text-xs text-teal-200">Wilayah Bergerak</div>
                </div>
              </div>
            </div>

            {/* Right Visual Showcase (Dynamically Configured from Admin Galeri) */}
            <div className="lg:col-span-5 relative">
              <div className="relative mx-auto max-w-md lg:max-w-none">
                <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white/20 aspect-4/3 sm:aspect-5/4 bg-slate-800">
                  <img
                    src={heroImageUrl}
                    alt={heroImageAlt}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 text-left">
                    <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#172033] bg-[#F4B942] px-2 py-0.5 rounded font-black">
                      {heroImageBadge}
                    </span>
                    <h2 className="text-sm font-bold text-white mt-1 leading-snug">
                      {heroImageTitle}
                    </h2>
                  </div>
                </div>

                {/* Floating Badge */}
                <div className="absolute -bottom-6 -left-6 bg-[#FFFFFF] text-[#172033] p-4 rounded-2xl shadow-xl border border-slate-100 hidden sm:flex items-center space-x-3">
                  <div className="p-3 bg-[#0F766E]/10 text-[#0F766E] rounded-xl">
                    <ShieldCheck className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-slate-500 uppercase">{heroFocusBadge}</div>
                    <div className="text-sm font-extrabold text-[#172033]">{heroFocusTitle}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. DYNAMIC STATS SECTION */}
      <section className="bg-[#FFFFFF] py-12 border-b border-slate-200/80" aria-label="Statistik Dampak Organisasi">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-6 text-center">
            <div className="p-4 rounded-2xl bg-[#F8FAF7] border border-slate-100">
              <div className="text-2xl sm:text-3xl font-black text-[#0F766E]">{programsCount || 24}</div>
              <div className="text-xs font-bold text-[#172033] mt-1">Program Inklusi</div>
            </div>
            <div className="p-4 rounded-2xl bg-[#F8FAF7] border border-slate-100">
              <div className="text-2xl sm:text-3xl font-black text-[#0F766E]">{totalBeneficiaries}</div>
              <div className="text-xs font-bold text-[#172033] mt-1">Penerima Manfaat</div>
            </div>
            <div className="p-4 rounded-2xl bg-[#F8FAF7] border border-slate-100">
              <div className="text-2xl sm:text-3xl font-black text-[#8a5704]">{productsCount || 36}</div>
              <div className="text-xs font-bold text-[#172033] mt-1">Produk Karya UMKM</div>
            </div>
            <div className="p-4 rounded-2xl bg-[#F8FAF7] border border-slate-100">
              <div className="text-2xl sm:text-3xl font-black text-[#2563EB]">{volunteersCount || 185}</div>
              <div className="text-xs font-bold text-[#172033] mt-1">Relawan Inklusi</div>
            </div>
            <div className="p-4 rounded-2xl bg-[#F8FAF7] border border-slate-100 col-span-2 md:col-span-1">
              <div className="text-2xl sm:text-3xl font-black text-[#F4B942]">{partnersCount || 32}</div>
              <div className="text-xs font-bold text-[#172033] mt-1">Mitra Kolaborasi</div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. EMPAT PILAR UTAMA OCI */}
      <section className="py-20 bg-[#F8FAF7]" aria-labelledby="section-pillars-title">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto space-y-3 mb-14">
            <span className="text-xs font-extrabold uppercase tracking-widest text-[#0F766E] bg-[#0F766E]/10 px-3 py-1 rounded-full border border-[#0F766E]/20">
              Pilar Gerakan OCI
            </span>
            <h2 id="section-pillars-title" className="text-2xl sm:text-4xl font-black text-[#172033]">
              Mendorong Transformasi Menyeluruh di Cirebon
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Kami bergerak melalui empat strategi terpadu yang memadukan pemberdayaan kemandirian, perlindungan hak, dan reformasi aksesibilitas publik.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Pilar 1 */}
            <div className="bg-[#FFFFFF] p-7 rounded-3xl border border-slate-200/90 shadow-xs hover:shadow-md transition-all group">
              <div className="w-13 h-13 rounded-2xl bg-[#0F766E]/10 text-[#0F766E] flex items-center justify-center mb-5 group-hover:bg-[#0F766E] group-hover:text-white transition-colors">
                <ShoppingBag className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-[#172033] mb-2">Pemberdayaan Ekonomi</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Inkubasi bisnis, pelatihan vokasi kerajinan & kuliner khas Cirebon, literasi keuangan digital, serta pembukaan pasar mandiri bagi wirausaha difabel.
              </p>
            </div>

            {/* Pilar 2 */}
            <div className="bg-[#FFFFFF] p-7 rounded-3xl border border-slate-200/90 shadow-xs hover:shadow-md transition-all group">
              <div className="w-13 h-13 rounded-2xl bg-[#F4B942]/20 text-[#8a5704] flex items-center justify-center mb-5 group-hover:bg-[#F4B942] group-hover:text-[#172033] transition-colors">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-[#172033] mb-2">Advokasi & Hak Hukum</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Pengawalan kebijakan Perda Disabilitas di Kabupaten Cirebon, pendampingan hukum pro bono, mediasi anti-diskriminasi, dan posko aspirasi masyarakat.
              </p>
            </div>

            {/* Pilar 3 */}
            <div className="bg-[#FFFFFF] p-7 rounded-3xl border border-slate-200/90 shadow-xs hover:shadow-md transition-all group">
              <div className="w-13 h-13 rounded-2xl bg-[#2563EB]/10 text-[#2563EB] flex items-center justify-center mb-5 group-hover:bg-[#2563EB] group-hover:text-white transition-colors">
                <BookOpen className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-[#172033] mb-2">Edukasi & Sekolah Inklusi</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Sosialisasi etika interaksi inklusif, pendampingan sekolah rintisan inklusi, pelatihan BISINDO, dan pengadaan literasi digital aksesibel.
              </p>
            </div>

            {/* Pilar 4 */}
            <div className="bg-[#FFFFFF] p-7 rounded-3xl border border-slate-200/90 shadow-xs hover:shadow-md transition-all group">
              <div className="w-13 h-13 rounded-2xl bg-[#0F766E]/10 text-[#0F766E] flex items-center justify-center mb-5 group-hover:bg-[#0F766E] group-hover:text-white transition-colors">
                <MapPin className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-[#172033] mb-2">Aksesibilitas Fasilitas</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Audit aksesibilitas ruang publik, penyusunan Peta Inklusi Cirebon, serta advokasi ramah trotoar, halte, dan pusat layanan kesehatan.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. KARYA & UMKM DISABILITAS SHOWCASE */}
      <section className="py-20 bg-[#FFFFFF] border-y border-slate-200/80" aria-labelledby="umkm-showcase-title">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
            <div className="space-y-2">
              <span className="text-xs font-extrabold uppercase tracking-widest text-[#8a5704] bg-[#F4B942]/20 px-3 py-1 rounded-full font-black">
                Etalase Karya Disabilitas
              </span>
              <h2 id="umkm-showcase-title" className="text-2xl sm:text-3xl font-black text-[#172033]">
                Produk & Jasa Wirausaha Binaan
              </h2>
              <p className="text-xs sm:text-sm text-slate-600">
                Dukung kemandirian pelaku usaha disabilitas di Cirebon dengan berbelanja karya berkualitas tinggi.
              </p>
            </div>
            <Link
              href="/karya"
              className="mt-4 md:mt-0 text-sm font-bold text-[#0F766E] hover:text-[#0b5953] inline-flex items-center"
            >
              <span>Lihat Semua Katalog UMKM</span>
              <ArrowRight className="w-4 h-4 ml-1" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.length === 0 ? (
              <div className="sm:col-span-2 lg:col-span-4 p-8 bg-slate-50 border-2 border-dashed border-slate-200 rounded-3xl text-center space-y-3">
                <ShoppingBag className="w-8 h-8 text-[#F4B942] mx-auto" />
                <h3 className="text-base font-bold text-slate-800">Belum Ada Produk UMKM yang Terdaftar</h3>
                <p className="text-xs text-slate-500 max-w-md mx-auto">
                  Produk karya dan jasa wirausaha difabel akan tampil di sini setelah ditambahkan oleh Administrator.
                </p>
              </div>
            ) : (
              featuredProducts.map((product) => {
                const phoneClean = product.orderPhone ? product.orderPhone.replace(/\D/g, '') : '';
                const waPhone = phoneClean.startsWith('0') ? '62' + phoneClean.slice(1) : phoneClean;

                return (
                  <div
                    key={product.id}
                    className="bg-[#FFFFFF] rounded-3xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-lg transition-all flex flex-col group"
                  >
                    <div className="relative h-44 w-full bg-slate-100 overflow-hidden">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                      />
                      <div className="absolute top-2.5 right-2.5 bg-white/90 backdrop-blur-xs text-[#172033] text-[10px] font-bold px-2 py-0.5 rounded-md">
                        {product.category}
                      </div>
                    </div>
                    <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                      <div>
                        <div className="text-[11px] text-[#0F766E] font-bold">
                          {product.entrepreneurName || 'Pelaku Usaha Difabel'}
                        </div>
                        <h3 className="text-sm font-bold text-[#172033] leading-tight mt-0.5 line-clamp-1">
                          {product.name}
                        </h3>
                        <div className="text-sm font-black text-[#172033] mt-2">
                          {product.price ? `Rp ${product.price.toLocaleString('id-ID')}` : 'Harga Menyesuaikan'}
                        </div>
                      </div>

                      <a
                        href={`https://wa.me/${waPhone}?text=${encodeURIComponent(
                          `Halo, saya tertarik memesan produk "${product.name}" karya ${product.entrepreneurName || 'difabel'} yang tertera di website OCI.`
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full py-2.5 px-3 bg-[#0F766E]/10 hover:bg-[#0F766E] text-[#0F766E] hover:text-white rounded-xl text-xs font-bold transition-colors flex items-center justify-center space-x-1.5"
                      >
                        <Phone className="w-3.5 h-3.5" />
                        <span>Pesan via WhatsApp</span>
                      </a>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </section>

      {/* 5. PETA INKLUSI & LAYANAN PUBLIK FAST ACCESS */}
      <section className="py-20 bg-[#F8FAF7]" aria-labelledby="interactive-services-title">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left: Advocacy & Services Action Cards */}
            <div className="lg:col-span-6 space-y-6">
              <div>
                <span className="text-xs font-extrabold uppercase tracking-widest text-[#0F766E] bg-[#0F766E]/10 px-3 py-1 rounded-full font-bold">
                  Layanan Publik Terpadu
                </span>
                <h2 id="interactive-services-title" className="text-2xl sm:text-3xl font-black text-[#172033] mt-2">
                  Suara & Hak Anda adalah Prioritas Kami
                </h2>
                <p className="text-sm text-slate-600 mt-2">
                  Kirimkan aspirasi terkait fasilitas publik atau ajukan permohonan pendampingan hukum dan sosial secara aman dan terjamin kerahasiaannya.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Aspirasi Card */}
                <Link
                  href="/layanan/aspirasi"
                  className="p-6 rounded-3xl bg-white hover:bg-teal-50/50 border border-slate-200 hover:border-[#0F766E]/40 shadow-2xs hover:shadow-md transition-all group"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#0F766E] text-white flex items-center justify-center mb-4">
                    <FileText className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-bold text-[#172033] group-hover:text-[#0F766E]">
                    Posko Aspirasi Publik
                  </h3>
                  <p className="text-xs text-slate-600 mt-1">
                    Laporkan hambatan aksesibilitas atau diskriminasi publik. Dapatkan nomor tiket pelacakan otomatis.
                  </p>
                </Link>

                {/* Pendampingan Card */}
                <Link
                  href="/layanan/pendampingan"
                  className="p-6 rounded-3xl bg-white hover:bg-amber-50/50 border border-slate-200 hover:border-[#F4B942]/60 shadow-2xs hover:shadow-md transition-all group"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#F4B942] text-[#172033] flex items-center justify-center mb-4">
                    <HeartHandshake className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-bold text-[#172033] group-hover:text-[#8a5704]">
                    Permohonan Pendampingan
                  </h3>
                  <p className="text-xs text-slate-600 mt-1">
                    Bantuan hukum, akses dokumen kependudukan, atau pendampingan disabilitas terpadu secara pro bono.
                  </p>
                </Link>
              </div>
            </div>

            {/* Right: Cirebon Inclusion Map Teaser */}
            <div className="lg:col-span-6 bg-gradient-to-br from-[#0F766E] to-[#172033] rounded-3xl p-8 text-white shadow-xl space-y-6">
              <div className="flex items-center space-x-2 text-xs text-[#F4B942] font-black">
                <MapPin className="w-4 h-4 text-[#F4B942]" />
                <span>Peta Inklusi Kabupaten Cirebon</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-black text-white">
                Temukan Lokasi & Fasilitas Publik yang Ramah Disabilitas
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Pemetaan independen fasilitas umum di Cirebon yang dilengkapi ram kursi roda, toilet difabel, guiding block tactile, dan petugas frontliner terlatih.
              </p>

              <div className="space-y-2 text-xs text-slate-200">
                <div className="flex items-center space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-[#F4B942]" />
                  <span>RSUD Waled & Rumah Sakit Rujukan Aksesibel</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-[#F4B942]" />
                  <span>Mal Pelayanan Publik (MPP) Sumber Cirebon</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-[#F4B942]" />
                  <span>Stasiun Cirebon Prujakan & Sentra Wisata Inklusif</span>
                </div>
              </div>

              <Link
                href="/layanan/peta"
                className="inline-flex items-center justify-center w-full py-3.5 bg-[#2563EB] hover:bg-[#1d4ed8] text-white text-xs font-bold rounded-2xl transition-all shadow-md"
              >
                <span>Buka Peta Inklusi Interaktif</span>
                <ArrowRight className="w-4 h-4 ml-1.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 6. PROGRAM INKLUSI (CARD TANPA GAMBAR) & BERITA TERKINI */}
      <section className="py-20 bg-[#FFFFFF] border-t border-slate-200/80" aria-labelledby="programs-news-title">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Left: Program Inklusi (Clean Cards Tanpa Gambar) */}
            <div className="lg:col-span-6 space-y-6">
              <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                <div>
                  <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#0F766E]">
                    Inisiatif Berkelanjutan
                  </span>
                  <h2 className="text-xl sm:text-2xl font-black text-[#172033]">Program Inklusi</h2>
                </div>
                <Link
                  href="/program"
                  className="text-xs font-bold text-[#0F766E] hover:text-[#0b5953] inline-flex items-center"
                >
                  <span>Lihat Semua</span>
                  <ArrowRight className="w-3.5 h-3.5 ml-1" />
                </Link>
              </div>

              <div className="space-y-4">
                {featuredPrograms.length === 0 ? (
                  <div className="p-8 bg-slate-50 border-2 border-dashed border-slate-200 rounded-3xl text-center space-y-2">
                    <Target className="w-7 h-7 text-[#0F766E] mx-auto opacity-70" />
                    <h3 className="text-sm font-bold text-slate-800">Belum Ada Program Inklusi</h3>
                    <p className="text-xs text-slate-500">
                      Program inklusi akan ditampilkan di sini setelah dipublikasikan oleh Administrator.
                    </p>
                  </div>
                ) : (
                  featuredPrograms.map((program) => (
                    <div
                      key={program.id}
                      className="p-6 rounded-3xl bg-[#FFFFFF] border border-slate-200 shadow-2xs hover:shadow-md hover:border-[#0F766E]/50 transition-all flex flex-col justify-between space-y-3 group"
                    >
                      <div className="space-y-2">
                        {/* Header Badges: Category & Status */}
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[11px] font-extrabold text-[#0F766E] bg-[#0F766E]/10 px-2.5 py-1 rounded-lg">
                            {program.category}
                          </span>
                          <span className="text-[10px] font-bold text-slate-600 bg-slate-100 px-2 py-0.5 rounded-md">
                            {program.status === 'ACTIVE' ? 'Sedang Berjalan' : 'Selesai'}
                          </span>
                        </div>

                        {/* Program Title */}
                        <h3 className="text-base font-bold text-[#172033] group-hover:text-[#0F766E] transition-colors leading-snug">
                          {program.title}
                        </h3>

                        {/* Summary */}
                        <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                          {program.summary}
                        </p>
                      </div>

                      {/* Footer Info & Action */}
                      <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                        <div className="flex items-center space-x-3 text-slate-500">
                          <span className="flex items-center">
                            <MapPin className="w-3.5 h-3.5 mr-1 text-[#0F766E] shrink-0" />
                            <span>{program.location}</span>
                          </span>
                          {program.targetBeneficiaries > 0 && (
                            <span className="hidden sm:flex items-center text-teal-800 font-bold">
                              <Users className="w-3.5 h-3.5 mr-1" />
                              <span>{program.currentBeneficiaries}/{program.targetBeneficiaries} Penerima</span>
                            </span>
                          )}
                        </div>

                        <Link
                          href={`/program/${program.slug}`}
                          className="font-bold text-[#0F766E] hover:text-[#0b5953] inline-flex items-center text-xs group-hover:translate-x-0.5 transition-transform"
                        >
                          <span>Detail</span>
                          <ArrowRight className="w-3.5 h-3.5 ml-1" />
                        </Link>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>

            {/* Right: Warta & Berita Terkini */}
            <div className="lg:col-span-6 space-y-6">
              <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                <div>
                  <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#0F766E]">
                    Publikasi & Liputan
                  </span>
                  <h2 className="text-xl sm:text-2xl font-black text-[#172033]">Warta & Berita Terkini</h2>
                </div>
                <Link
                  href="/berita"
                  className="text-xs font-bold text-[#0F766E] hover:text-[#0b5953] inline-flex items-center"
                >
                  <span>Semua Berita</span>
                  <ArrowRight className="w-3.5 h-3.5 ml-1" />
                </Link>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {latestNews.map((news) => (
                  <Link
                    key={news.id}
                    href={`/berita/${news.slug}`}
                    className="bg-[#FFFFFF] rounded-3xl border border-slate-200 overflow-hidden shadow-2xs hover:shadow-md transition-all flex flex-col group"
                  >
                    <div className="relative h-40 w-full overflow-hidden bg-slate-100">
                      <img
                        src={news.coverImage}
                        alt={news.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                      />
                    </div>
                    <div className="p-5 flex-1 flex flex-col justify-between space-y-2">
                      <span className="text-[10px] font-bold text-[#0F766E] uppercase">
                        {news.category}
                      </span>
                      <h3 className="text-sm font-bold text-[#172033] group-hover:text-[#0F766E] transition-colors leading-snug line-clamp-2">
                        {news.title}
                      </h3>
                      <p className="text-xs text-slate-500 line-clamp-2">
                        {news.summary}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}
