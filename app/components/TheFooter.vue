<script setup>
// Ikon media sosial (path SVG 24x24 dari Simple Icons, lisensi CC0).
// Ditanam langsung supaya tidak perlu paket tambahan.
const icons = {
  whatsapp:
    "M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z",
  instagram:
    "M7.0301.084c-1.2768.0602-2.1487.264-2.911.5634-.7888.3075-1.4575.72-2.1228 1.3877-.6652.6677-1.075 1.3368-1.3802 2.127-.2954.7638-.4956 1.6365-.552 2.914-.0564 1.2775-.0689 1.6882-.0626 4.947.0062 3.2586.0206 3.6671.0825 4.9473.061 1.2765.264 2.1482.5635 2.9107.308.7889.72 1.4573 1.388 2.1228.6679.6655 1.3365 1.0743 2.1285 1.38.7632.295 1.6361.4961 2.9134.552 1.2773.056 1.6884.069 4.9462.0627 3.2578-.0062 3.668-.0207 4.9478-.0814 1.28-.0607 2.147-.2652 2.9098-.5633.7889-.3086 1.4578-.72 2.1228-1.3881.665-.6682 1.0745-1.3378 1.3795-2.1284.2957-.7632.4966-1.636.552-2.9124.056-1.2809.0692-1.6898.063-4.948-.0063-3.2583-.021-3.6668-.0817-4.9465-.0607-1.2797-.264-2.1487-.5633-2.9117-.3084-.7889-.72-1.4568-1.3876-2.1228C21.2982 1.33 20.628.9208 19.8378.6165 19.074.321 18.2017.1197 16.9244.0645 15.6471.0093 15.236-.005 11.977.0014 8.718.0076 8.31.0215 7.0301.0839m.1402 21.6932c-1.17-.0509-1.8053-.2453-2.2287-.408-.5606-.216-.96-.4771-1.3819-.895-.422-.4178-.6811-.8186-.9-1.378-.1644-.4234-.3624-1.058-.4171-2.228-.0595-1.2645-.072-1.6442-.079-4.848-.007-3.2037.0053-3.583.0607-4.848.05-1.169.2456-1.805.408-2.2282.216-.5613.4762-.96.895-1.3816.4188-.4217.8184-.6814 1.3783-.9003.423-.1651 1.0575-.3614 2.227-.4171 1.2655-.06 1.6447-.072 4.848-.079 3.2033-.007 3.5835.005 4.8495.0608 1.169.0508 1.8053.2445 2.228.408.5608.216.96.4754 1.3816.895.4217.4194.6816.8176.9005 1.3787.1653.4217.3617 1.056.4169 2.2263.0602 1.2655.0739 1.645.0796 4.848.0058 3.203-.0055 3.5834-.061 4.848-.051 1.17-.245 1.8055-.408 2.2294-.216.5604-.4763.96-.8954 1.3814-.419.4215-.8181.6811-1.3783.9-.4224.1649-1.0577.3617-2.2262.4174-1.2656.0595-1.6448.072-4.8493.079-3.2045.007-3.5825-.006-4.848-.0608M16.953 5.5864A1.44 1.44 0 1 0 18.39 4.144a1.44 1.44 0 0 0-1.437 1.4424M5.8385 12.012c.0067 3.4032 2.7706 6.1557 6.173 6.1493 3.4026-.0065 6.157-2.7701 6.1506-6.1733-.0065-3.4032-2.771-6.1565-6.174-6.1498-3.403.0067-6.156 2.771-6.1496 6.1738M8 12.0077a4 4 0 1 1 4.008 3.9921A3.9996 3.9996 0 0 1 8 12.0077",
  facebook:
    "M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z",
  threads:
    "M18.263 11.097c-.03-3.486-1.92-5.586-5.111-5.586-2.13 0-3.922.963-4.863 2.499l2.062 1.438c.535-.843 1.272-1.543 2.628-1.543 1.528 0 2.318.85 2.544 2.431a15 15 0 0 0-2.236-.173c-4.125 0-6.068 1.867-6.068 4.336s1.943 3.99 4.804 3.99c3.139 0 5.013-2.115 5.781-4.735.798.361 1.348 1.204 1.348 2.47 0 3.387-3.907 5.232-7.22 5.232-4.885 0-8.077-3.207-8.077-8.424 0-6.392 4.223-10.487 9.9-10.487 3.808 0 5.69 1.671 6.97 3.914l2.108-1.475C21.44 2.078 18.331 0 13.663 0 6.227 0 1.168 5.277 1.168 12.934c0 7 4.953 11.066 10.856 11.066 4.878 0 9.809-2.846 9.809-7.716 0-2.545-1.46-4.231-3.569-5.187m-6.33 4.855c-1.077 0-2.026-.512-2.026-1.453 0-1.483 1.822-1.934 3.606-1.934.678 0 1.34.045 1.927.173-.422 1.927-1.671 3.215-3.508 3.214Z",
  tiktok:
    "M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z",
  youtube:
    "M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z",
  telegram:
    "M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z",
  x:
    "M14.234 10.162 22.977 0h-2.072l-7.591 8.824L7.251 0H.258l9.168 13.343L.258 24H2.33l8.016-9.318L16.749 24h6.993zm-2.837 3.299-.929-1.329L3.076 1.56h3.182l5.965 8.532.929 1.329 7.754 11.09h-3.182z",
};

// =====================================
// WHATSAPP BELANJAAN PASAR
// =====================================

const WHATSAPP_NUMBER = "6288901187261";

const whatsappLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  "Halo Belanjaan Pasar, saya ingin memesan.",
)}`;

// =====================================
// COPYRIGHT
// =====================================

const year = new Date().getFullYear();

// =====================================
// NAVIGASI
// =====================================

const navLinks = [
  { label: "Produk", href: "#produk" },
  { label: "Keunggulan", href: "#keunggulan" },
  { label: "Layanan", href: "#layanan" },
  { label: "Cara Pesan", href: "#cara-pesan" },
  { label: "Tentang Kami", href: "#tentang-kami" },
  { label: "Lokasi & Kontak", href: "#kontak" },
  { label: "FAQ", href: "#faq" },
];

// =====================================
// PRODUK
// =====================================

const productLinks = [
  { label: "Ayam", href: "#produk" },
  { label: "Daging", href: "#produk" },
  { label: "Sayuran", href: "#produk" },
  { label: "Produk Lainnya", href: "#produk" },
];

// =====================================
// LAYANAN
// =====================================

const serviceLinks = [
  { label: "Ngebelanjain", href: "#layanan" },
  { label: "Jasa Kirim", href: "#layanan" },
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
// METODE PEMBAYARAN
// =====================================

const paymentMethods = [
  {
    name: "Transfer BCA",
    desc: "Transfer bank",
    imgSrc: "/icons/icons-bca.svg",
  },
  {
    name: "QRIS",
    desc: "Scan & bayar",
    imgSrc: "/icons/icons-qris.svg",
  },
  {
    name: "Bayar COD",
    desc: "Bayar di tempat",
    imgSrc: "/icons/icons-cod.svg",
  },
];

// =====================================
// SOCIAL MEDIA
// =====================================

const socials = [
  {
    name: "WhatsApp",
    href: whatsappLink,
    path: icons.whatsapp,
  },
  {
    name: "Instagram",
    href: "#",
    path: icons.instagram,
  },
  {
    name: "Facebook",
    href: "#",
    path: icons.facebook,
  },
  {
    name: "Threads",
    href: "#",
    path: icons.threads,
  },
  {
    name: "TikTok",
    href: "#",
    path: icons.tiktok,
  },
  {
    name: "YouTube",
    href: "#",
    path: icons.youtube,
  },
  {
    name: "Telegram",
    href: "#",
    path: icons.telegram,
  },
  {
    name: "X",
    href: "#",
    path: icons.x,
  },
];
</script>

<template>
  <footer
    class="relative overflow-hidden bg-[#00250f] px-5 pt-16 md:px-10 md:pt-24"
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
    <!-- =====================================
         MAIN CONTAINER
    ====================================== -->

    <div class="relative mx-auto max-w-[1280px]">
      <!-- =====================================
           CTA WHATSAPP
      ====================================== -->

      <div
        v-reveal
        class="flex flex-col items-start justify-between gap-6 rounded-3xl border border-[#1F6B3A]/10 bg-white p-7 shadow-[0_15px_40px_-25px_rgba(31,107,58,0.15)] md:flex-row md:items-center md:p-10"
      >
        <div class="max-w-[560px]">
          <h2
            class="font-['Plus_Jakarta_Sans'] text-2xl font-extrabold leading-tight text-[#131B2E] md:text-4xl"
          >
            Belanja kebutuhan pasar jadi lebih praktis
          </h2>

          <p class="mt-3 text-[15px] leading-relaxed text-[#131B2E]/65">
            Pesan lewat aplikasi atau WhatsApp, kami bantu belanja dan antar ke
            rumah Anda.
          </p>
        </div>

        <a
          :href="whatsappLink"
          target="_blank"
          rel="noopener noreferrer"
          class="group inline-flex shrink-0 items-center gap-2 rounded-full bg-[#1F6B3A] px-7 py-3.5 text-[15px] font-bold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#164F2B] hover:shadow-[0_12px_30px_-10px_rgba(31,107,58,0.4)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A9E6B6]"
        >
          <svg
            viewBox="0 0 24 24"
            class="h-5 w-5"
            fill="currentColor"
            aria-hidden="true"
          >
            <path :d="icons.whatsapp" />
          </svg>

          Pesan via WhatsApp

          <span
            class="transition-transform duration-300 group-hover:translate-x-1"
            aria-hidden="true"
          >
            →
          </span>
        </a>
      </div>

      <!-- =====================================
           MAIN FOOTER CONTENT
      ====================================== -->

      <div
        v-reveal
        class="mt-11 flex flex-col gap-12 border-b border-white/20 pb-14 lg:flex-row lg:items-start lg:gap-14"
      >
        <!-- =====================================
             BRAND, DESCRIPTION & SOCIAL MEDIA
        ====================================== -->

        <div class="w-full lg:w-[45%] lg:max-w-[450px] lg:shrink-0">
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
            class="mt-5 max-w-[340px] text-[14.5px] leading-relaxed text-white/70"
          >
            Layanan belanja kebutuhan pasar online yang membantu Anda memenuhi
            kebutuhan sehari-hari dengan lebih praktis.
          </p>

          <!-- Social Heading -->
          <h3
            class="mt-7 text-xs font-extrabold uppercase tracking-[1.2px] text-[#A9E6B6]"
          >
            Ikuti Kami
          </h3>

          <!-- Social Media Links -->
          <ul class="mt-4 flex flex-wrap gap-1">
            <li v-for="s in socials" :key="s.name">
              <a
                :href="s.href"
                :target="s.name === 'WhatsApp' ? '_blank' : undefined"
                :rel="s.name === 'WhatsApp' ? 'noopener noreferrer' : undefined"
                :aria-label="s.name"
                :title="s.name"
                class="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition-all duration-300 hover:-translate-y-0.5 hover:border-[#1FAF38] hover:bg-[#1F6B3A] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A9E6B6]"
              >
                <svg
                  viewBox="0 0 24 24"
                  class="h-[18px] w-[18px]"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path :d="s.path" />
                </svg>
              </a>
            </li>
          </ul>
        </div>

        <!-- =====================================
             LINK COLUMNS
        ====================================== -->

        <div
          class="flex w-full flex-col gap-10 sm:flex-row sm:flex-wrap lg:flex-1 lg:justify-between lg:gap-8"
        >
          <!-- NAVIGASI -->
          <div class="w-full sm:min-w-[140px] sm:flex-1 sm:basis-[150px]">
            <h3
              class="text-xs font-extrabold uppercase tracking-[1.2px] text-[#A9E6B6]"
            >
              Navigasi
            </h3>

            <ul class="mt-4 flex flex-col gap-1">
              <li v-for="item in navLinks" :key="item.label">
                <a
                  :href="item.href"
                  class="group relative inline-block py-[7px] text-[14px] text-white/70 transition-colors duration-200 hover:text-[#A9E6B6]"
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
          <div class="w-full sm:min-w-[145px] sm:flex-1 sm:basis-[160px]">
            <h3
              class="text-xs font-extrabold uppercase tracking-[1.2px] text-[#A9E6B6]"
            >
              Produk
            </h3>

            <ul class="mt-4 flex flex-col gap-1">
              <li v-for="item in productLinks" :key="item.label">
                <a
                  :href="item.href"
                  class="group relative inline-block py-[7px] text-[14px] text-white/70 transition-colors duration-200 hover:text-[#A9E6B6]"
                >
                  {{ item.label }}

                  <span
                    class="absolute bottom-[5px] left-0 h-px w-0 bg-[#A9E6B6] transition-all duration-300 group-hover:w-full"
                  ></span>
                </a>
              </li>
            </ul>

            <h3
              class="mt-7 text-xs font-extrabold uppercase tracking-[1.2px] text-[#A9E6B6]"
            >
              Layanan
            </h3>

            <ul class="mt-4 flex flex-col gap-1">
              <li v-for="item in serviceLinks" :key="item.label">
                <a
                  :href="item.href"
                  class="group relative inline-block py-[7px] text-[14px] text-white/70 transition-colors duration-200 hover:text-[#A9E6B6]"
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
          <div class="w-full sm:min-w-[220px] sm:flex-[1.3] sm:basis-[220px]">
            <h3
              class="text-xs font-extrabold uppercase tracking-[1.2px] text-[#A9E6B6]"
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
        </div>
      </div>

      <!-- =====================================
           PAYMENT METHODS
      ====================================== -->

      <div
        v-reveal
        class="mt-7 flex flex-col gap-5 border-b border-white/20 pb-7 lg:flex-row lg:items-center lg:justify-between"
      >
        <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-5">
          <h3
            class="shrink-0 text-xs font-extrabold uppercase tracking-[1.2px] text-[#A9E6B6]"
          >
            Metode Pembayaran
          </h3>

          <!-- Payment Logos -->
          <ul class="flex flex-wrap gap-2 sm:gap-3">
            <li
              v-for="m in paymentMethods"
              :key="m.name"
              class="flex items-center gap-2.5 rounded-xl border border-white/15 bg-white/10 px-3 py-2.5 transition-all duration-300 hover:border-white/30 hover:bg-white/15"
            >
              <!-- Payment Image -->
              <span
                class="flex h-9 w-11 shrink-0 items-center justify-center overflow-hidden rounded-md bg-white p-1.5"
              >
                <img
                  :src="m.imgSrc"
                  :alt="m.name"
                  class="h-full w-full object-contain"
                  loading="lazy"
                />
              </span>

              <!-- Payment Information -->
              <span>
                <span
                  class="block whitespace-nowrap text-[13px] font-bold leading-tight text-white"
                >
                  {{ m.name }}
                </span>

                <span
                  class="mt-1 block whitespace-nowrap text-[11px] text-white/55"
                >
                  {{ m.desc }}
                </span>
              </span>
            </li>
          </ul>
        </div>
      </div>

      <!-- =====================================
           COPYRIGHT
      ====================================== -->

      <div
        class="flex flex-col items-start gap-3 py-7 text-[13px] text-white/60 sm:flex-row sm:items-center sm:justify-between"
      >
        <p>&copy; {{ year }} Belanjaan Pasar. Hak cipta dilindungi.</p>

        <p>Pengantaran radius maks. 7 km dari Pasar Alfa Indah</p>
      </div>
    </div>
  </footer>
</template>