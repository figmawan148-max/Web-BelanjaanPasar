<script setup>
import AppDownloadBlock from "./AppDownloadBlock.vue";

// =====================================
// WHATSAPP CHANNEL BELANJAAN PASAR
// =====================================

const whatsappLink =
  "https://whatsapp.com/channel/0029Vb9gpFKEFeXcZMLWJR0t";

// =====================================
// COPYRIGHT
// =====================================

const year = new Date().getFullYear();

// =====================================
// NAVIGASI
// =====================================

const navLinks = [
  { label: "Produk", href: "/#produk" },
  { label: "Keunggulan", href: "/#keunggulan" },
  { label: "Layanan", href: "/#layanan" },
  { label: "Cara Pesan", href: "/#cara-pesan" },
  { label: "Tentang Kami", href: "/#tentang-kami" },
  { label: "Lokasi & Kontak", href: "/#kontak" },
  { label: "FAQ", href: "/#faq" },
];

// =====================================
// PRODUK
// =====================================

const productLinks = [
  { label: "Ayam", href: "/#produk" },
  { label: "Daging", href: "/#produk" },
  { label: "Sayuran", href: "/#produk" },
  { label: "Produk Lainnya", href: "/#produk" },
];

// =====================================
// LAYANAN
// =====================================

const serviceLinks = [
  { label: "Ngebelanjain", href: "/#layanan" },
  { label: "Jasa Kirim", href: "/#layanan" },
];

// =====================================
// KONTAK & LOKASI
// =====================================

const contacts = [
  {
    label: "WhatsApp",
    value: "0889 0118 7261",
  },
  {
    label: "Lokasi",
    value:
      "Pasar Alfa Indah, Jl. Palem V, Petukangan Utara, Pesanggrahan, Jakarta Selatan 12660.",
  },
  {
    label: "Jam Operasional",
    value: "Setiap hari, 06.00–10.00 WIB",
  },
];

// =====================================
// SOCIAL MEDIA
// =====================================

const socials = [
  {
    name: "WhatsApp",
    href: whatsappLink,
    icon: "/icons/icon-Whatsapp.svg",
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/belanjaanpasarcom?dmpr=MWp6dDNwNTNodzJ0Mw==",
    icon: "/icons/icon-Instagram.svg",
  },
  {
    name: "Facebook",
    href: "https://www.facebook.com/profile.php?id=61595346702114",
    icon: "/icons/icon-Facebook.svg",
  },
  {
    name: "Threads",
    href: "https://www.threads.com/@belanjaanpasarcom",
    icon: "/icons/icon-Threads.svg",
  },
  {
    name: "TikTok",
    href: "https://www.tiktok.com/@belanjaanpasar.com",
    icon: "/icons/icon-Tiktok.svg",
  },
  {
    name: "YouTube",
    href: "https://youtube.com/@belanjaan_pasar?si=_f07iwHofCRzsTLQ",
    icon: "/icons/icon-Youtube.svg",
  },
  {
    name: "Telegram",
    href: "https://t.me/belanjaanpasar",
    icon: "/icons/icon-Telegram.svg",
  },
  {
    name: "X",
    href: "https://x.com/BelanjaanPasar",
    icon: "/icons/icon-X.svg",
  },
];
</script>

<template>
  <footer
    class="relative overflow-hidden bg-[#00250f] px-5 pt-14 md:px-10 md:pt-20"
    style="
      background-image:
        radial-gradient(
          ellipse at 88% 46%,
          rgba(255, 176, 64, 0.22) 0%,
          rgba(255, 176, 64, 0) 60%
        ),
        radial-gradient(
          ellipse at 2% 100%,
          rgba(31, 175, 56, 0.28) 0%,
          rgba(31, 175, 56, 0) 60%
        ),
        linear-gradient(153deg, #00250f 0%, #003d1a 45%, #00652c 125%);
    "
  >
    <!-- MAIN CONTAINER -->
    <div class="relative mx-auto w-full max-w-[1280px]">
      <!-- =====================================
           MAIN FOOTER CONTENT
           DESKTOP: 2 KOLOM UTAMA
      ====================================== -->

      <div
        v-reveal
        class="grid grid-cols-1 gap-12 border-b border-white/20 pb-14 lg:items-start xl:grid-cols-[minmax(0,370px)_minmax(0,1fr)]"
      >
        <!-- =====================================
             BRAND, DESCRIPTION & SOCIAL MEDIA
        ====================================== -->

        <div class="w-full min-w-0">
          <!-- Logo -->
          <a href="/" class="group flex w-fit items-center gap-2">
            <img
              src="/icons/logo.svg"
              alt="Logo Belanjaan Pasar"
              class="h-10 w-auto object-contain"
            />

            <span
              class="font-['Plus_Jakarta_Sans'] text-xl font-extrabold text-[#FAF9F5] sm:text-2xl"
            >
              Belanjaan Pasar
            </span>
          </a>

          <!-- Description -->
          <p
            class="mt-5 max-w-[310px] text-[14.5px] leading-relaxed text-white/70"
          >
            Layanan belanja kebutuhan pasar online yang membantu Anda memenuhi
            kebutuhan sehari-hari dengan lebih praktis.
          </p>

          <!-- Social Heading -->
          <h3
            class="mt-5 text-xs font-extrabold uppercase tracking-[1.2px] text-[#A9E6B6]"
          >
            Ikuti Kami
          </h3>

          <!-- =====================================
               SOCIAL MEDIA LINKS
          ====================================== -->

          <ul class="mt-7 flex flex-wrap gap-7 lg:gap-7">
            <li v-for="s in socials" :key="s.name">
              <a
                :href="s.href"
                :target="s.href.startsWith('https://') ? '_blank' : undefined"
                :rel="
                  s.href.startsWith('https://')
                    ? 'noopener noreferrer'
                    : undefined
                "
                :aria-label="s.name"
                :title="s.name"
                class="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white text-white transition-all duration-300 hover:-translate-y-0.5 hover:border-[#1FAF38] hover:bg-[#1F6B3A] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A9E6B6]"
              >
                <img
                  :src="s.icon"
                  :alt="s.name"
                  class="h-[18px] w-[18px] shrink-0 object-contain"
                  loading="lazy"
                />
              </a>
            </li>
          </ul>
        </div>

        <!-- =====================================
             LINK COLUMNS
             MOBILE: 1 KOLOM
             TABLET: 2 KOLOM
             DESKTOP: 4 KOLOM
        ====================================== -->

        <div
          class="grid w-full min-w-0 grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-[120px_130px_150px_minmax(140px,1fr)] lg:gap-2 xl:grid-cols-[190px_190px_190px_minmax(0,1fr)]"
        >
          <!-- NAVIGASI -->
          <div class="min-w-0">
            <h3
              class="text-xs font-extrabold uppercase tracking-[1.2px] text-[#A9E6B6] lg:min-h-8"
            >
              Navigasi
            </h3>

            <ul class="mt-4 flex flex-col gap-1">
              <li v-for="item in navLinks" :key="item.label">
                <a
                  :href="item.href"
                  class="group relative inline-block rounded-sm py-[7px] text-[14px] text-white/70 transition-colors duration-200 hover:text-[#A9E6B6] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A9E6B6]"
                >
                  {{ item.label }}

                  <span
                    class="absolute bottom-[5px] left-0 h-px w-0 bg-[#A9E6B6] transition-all duration-300 group-hover:w-full"
                  ></span>
                </a>
              </li>
            </ul>
          </div>

          <!-- PRODUK & LAYANAN -->
          <div class="min-w-0">
            <h3
              class="text-xs font-extrabold uppercase tracking-[1.2px] text-[#A9E6B6] lg:min-h-8"
            >
              Produk
            </h3>

            <ul class="mt-4 flex flex-col gap-1">
              <li v-for="item in productLinks" :key="item.label">
                <a
                  :href="item.href"
                  class="group relative inline-block rounded-sm py-[7px] text-[14px] text-white/70 transition-colors duration-200 hover:text-[#A9E6B6] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A9E6B6]"
                >
                  {{ item.label }}

                  <span
                    class="absolute bottom-[5px] left-0 h-px w-0 bg-[#A9E6B6] transition-all duration-300 group-hover:w-full"
                  ></span>
                </a>
              </li>
            </ul>

            <!-- LAYANAN -->
            <h3
              class="mt-7 text-xs font-extrabold uppercase tracking-[1.2px] text-[#A9E6B6]"
            >
              Layanan
            </h3>

            <ul class="mt-4 flex flex-col gap-1">
              <li v-for="item in serviceLinks" :key="item.label">
                <a
                  :href="item.href"
                  class="group relative inline-block rounded-sm py-[7px] text-[14px] text-white/70 transition-colors duration-200 hover:text-[#A9E6B6] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A9E6B6]"
                >
                  {{ item.label }}

                  <span
                    class="absolute bottom-[5px] left-0 h-px w-0 bg-[#A9E6B6] transition-all duration-300 group-hover:w-full"
                  ></span>
                </a>
              </li>
            </ul>
          </div>

          <!-- KONTAK & LOKASI -->
          <div class="col-span-2 min-w-0 w-full lg:col-span-1">
            <h3
              class="text-xs font-extrabold uppercase tracking-[1.2px] text-[#A9E6B6] lg:min-h-8"
            >
              Kontak &amp; Lokasi
            </h3>

            <dl class="mt-4 flex flex-col gap-5 text-[13px] leading-relaxed">
              <div v-for="c in contacts" :key="c.label">
                <dt class="font-bold text-white">
                  {{ c.label }}
                </dt>

                <dd class="mt-1 break-words text-white/65">
                  {{ c.value }}
                </dd>
              </div>
            </dl>
          </div>

          <!-- DOWNLOAD APLIKASI DESKTOP -->
          <div class="hidden min-w-0 w-full lg:block">
            <AppDownloadBlock
              variant="desktop"
              class="block w-full min-w-0"
            />
          </div>
        </div>
      </div>

      <!-- =====================================
           APP DOWNLOAD MOBILE
           TOMBOL DOWNLOAD SAJA
      ====================================== -->

      <div
        v-reveal
        class="mt-7 border-b border-white/20 pb-7 lg:hidden"
      >
        <AppDownloadBlock variant="mobile" />
      </div>

      <!-- COPYRIGHT -->
      <div
        class="flex flex-col items-start gap-3 py-7 text-[13px] text-white/60 sm:flex-row sm:items-center sm:justify-between"
      >
        <p>&copy; {{ year }} Belanjaan Pasar. Hak cipta dilindungi.</p>

        <p>By Pasar Develeopment</p>
      </div>
    </div>
  </footer>
</template>