<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from "vue";

// =====================================
// WHATSAPP BELANJAAN PASAR
// =====================================

const WHATSAPP_NUMBER = "6288901187261";

const waLink = (text) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;

// =====================================
// WEB-TO-APP DEMO
// =====================================

const APP_DEMO_URL = "/app-demo";

const SMART_BANNER_URL = `${APP_DEMO_URL}?source=smart-banner`;

// Ganti dengan link halaman voucher jika sudah tersedia.
const VOUCHER_URL = "#";

// =====================================
// FORMAT HARGA
// =====================================

const rupiah = (number) => `Rp ${Number(number).toLocaleString("id-ID")}`;

// =====================================
// DESKTOP ANNOUNCEMENT BAR
// =====================================

// State khusus announcement desktop.
// Tidak mengendalikan konten promo utama.

const showDesktopAnnouncement = ref(true);

// =====================================
// SMART APP BANNER - MOBILE
// =====================================

// State global agar TheNavbar.vue dapat membaca
// apakah Smart App Banner sedang ditampilkan.

const showSmartAppBanner = useState("smart-app-banner-visible-v2", () => true);

// =====================================
// ANNOUNCEMENT DATA
// =====================================

const announcements = [
  "Antar ke rumah radius 7 km dari Pasar Alfa Indah",
  "Pesan lewat aplikasi atau WhatsApp",
  "Bayar dengan Transfer BCA, QRIS, atau COD",
  "Flash sale hari ini, stok terbatas!",
];

// =====================================
// FLASH SALE
// =====================================

// null = berakhir setiap tengah malam.
// Untuk jadwal tetap, isi tanggal ISO dengan zona waktu WIB.
// Contoh: '2026-12-31T23:59:59+07:00'

const FLASH_SALE_END = null;

// Data produk mengikuti desain Figma.
// Harga dan diskon menggunakan nilai yang ditampilkan pada desain.

const flashProducts = [
  {
    id: 1,
    name: "Ati Ampela Ayam Besar",
    image: "/images/ati-ampela.png",
    rating: "4.9",
    price: 30000,
    salePrice: 27000,
    discount: 10,
  },
  {
    id: 2,
    name: "Ayam Kampung Biang",
    image: "/images/ayam-kampung-biang.png",
    rating: "4.9",
    price: 220000,
    salePrice: 209000,
    discount: 5,
  },
  {
    id: 3,
    name: "Fillet Paha / Boneless Paha / BLP",
    image: "/images/fillet-paha.png",
    rating: "4.9",
    price: 260000,
    salePrice: 249000,
    discount: 5,
  },
  {
    id: 4,
    name: "Ayam Pejantan Ukuran Kecil",
    image: "/images/ayam-pejantan.png",
    rating: "4.9",
    price: 100000,
    salePrice: 89000,
    discount: 10,
  },
];

// =====================================
// COUNTDOWN
// =====================================

const endOfToday = () => {
  const date = new Date();
  date.setHours(23, 59, 59, 999);

  return date.getTime();
};

const getFlashSaleEnd = () => {
  if (!FLASH_SALE_END) {
    return endOfToday();
  }

  const parsedDate = new Date(FLASH_SALE_END).getTime();

  return Number.isFinite(parsedDate) ? parsedDate : endOfToday();
};

const now = ref(0);
const flashEnd = ref(0);

let timer = null;

onMounted(() => {
  now.value = Date.now();
  flashEnd.value = getFlashSaleEnd();

  timer = setInterval(() => {
    now.value = Date.now();

    // Reset countdown setiap hari jika menggunakan jadwal otomatis.
    if (!FLASH_SALE_END && now.value >= flashEnd.value) {
      flashEnd.value = endOfToday();
    }
  }, 1000);
});

onBeforeUnmount(() => {
  if (timer) {
    clearInterval(timer);
    timer = null;
  }
});

const remaining = computed(() => {
  return Math.max(0, flashEnd.value - now.value);
});

const isEnded = computed(() => {
  return flashEnd.value > 0 && remaining.value === 0;
});

const pad = (number) => String(number).padStart(2, "0");

const countdown = computed(() => {
  const totalSeconds = Math.floor(remaining.value / 1000);

  return [
    {
      label: "Jam",
      value: pad(Math.floor(totalSeconds / 3600)),
    },
    {
      label: "Menit",
      value: pad(Math.floor((totalSeconds % 3600) / 60)),
    },
    {
      label: "Detik",
      value: pad(totalSeconds % 60),
    },
  ];
});
</script>

<template>
  <!-- =====================================
       PROMO SECTION
  ====================================== -->

  <section id="promo" class="relative overflow-clip bg-[#E6F8ED]">
    <!-- =====================================
         DESKTOP ANNOUNCEMENT BAR
    ====================================== -->

    <div
      v-if="showDesktopAnnouncement"
      class="sticky top-[var(--promo-bar-top,0px)] z-40 hidden bg-gradient-to-r from-[#00250f] via-[#003d1a] to-[#00652c] text-white shadow-lg shadow-black/10 sm:block"
    >
      <div
        class="mx-auto flex max-w-[1280px] items-center gap-3 px-5 py-2.5 md:px-10"
      >
        <span
          class="shrink-0 rounded-full bg-[#ffb040] px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#3a2400]"
        >
          Promo
        </span>

        <div
          class="promo-marquee relative min-w-0 flex-1 overflow-hidden [mask-image:linear-gradient(to_right,transparent,#000_6%,#000_94%,transparent)]"
        >
          <div class="promo-marquee-track flex w-max">
            <ul
              v-for="n in 2"
              :key="n"
              :aria-hidden="n === 2"
              class="flex shrink-0 items-center gap-10 pr-10 text-[13px] font-medium"
            >
              <li
                v-for="msg in announcements"
                :key="msg"
                class="flex items-center gap-2 whitespace-nowrap"
              >
                <span class="h-1.5 w-1.5 rounded-full bg-[#a9e6b6]"></span>

                {{ msg }}
              </li>
            </ul>
          </div>
        </div>

        <a
          href="#flash-sale"
          class="hidden shrink-0 items-center gap-1.5 rounded-full border border-white/20 px-4 py-1.5 text-[12.5px] font-bold transition-colors duration-200 hover:bg-white/10 sm:inline-flex"
        >
          Lihat Flash Sale

          <svg
            viewBox="0 0 24 24"
            class="h-3.5 w-3.5"
            fill="none"
            stroke="currentColor"
            stroke-width="2.2"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
          >
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </a>

        <button
          type="button"
          aria-label="Tutup pengumuman"
          class="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-white/70 transition-colors duration-200 hover:bg-white/10 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#a9e6b6]"
          @click="showDesktopAnnouncement = false"
        >
          <svg
            viewBox="0 0 24 24"
            class="h-4 w-4"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            aria-hidden="true"
          >
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>
      </div>
    </div>

    <!-- =====================================
         SMART APP BANNER - MOBILE
    ====================================== -->

    <div
      v-if="showSmartAppBanner"
      class="smart-app-banner fixed inset-x-0 top-0 z-[70] flex h-[60px] box-border items-center gap-2.5 border-b border-white/10 bg-[#00250F] px-3 text-white shadow-[0_8px_24px_-12px_rgba(0,0,0,0.4)] sm:hidden"
    >
      <!-- Icon aplikasi -->
      <span
        class="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#1F6B3A] text-[#A9E6B6]"
      >
        <svg
          viewBox="0 0 24 24"
          class="h-5 w-5"
          fill="none"
          stroke="currentColor"
          stroke-width="1.8"
          stroke-linecap="round"
          stroke-linejoin="round"
          aria-hidden="true"
        >
          <rect x="6.5" y="2" width="11" height="20" rx="2.5" />
          <path d="M10 18.5h4" />
        </svg>
      </span>

      <!-- Informasi -->
      <div class="min-w-0 flex-1">
        <p class="truncate text-[11px] font-extrabold leading-tight">
          Belanja lebih praktis di aplikasi
        </p>

        <p class="mt-1 truncate text-[9.5px] text-white/65">
          Jelajahi produk dan layanan kami
        </p>
      </div>

      <!-- CTA -->
      <NuxtLink
        :to="SMART_BANNER_URL"
        class="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full bg-[#A9E6B6] px-3 text-[11px] font-extrabold text-[#003D1A] transition-all duration-200 hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
      >
        Buka App

        <svg
          viewBox="0 0 24 24"
          class="h-3.5 w-3.5"
          fill="none"
          stroke="currentColor"
          stroke-width="2.3"
          stroke-linecap="round"
          stroke-linejoin="round"
          aria-hidden="true"
        >
          <path d="M5 12h14M13 6l6 6-6 6" />
        </svg>
      </NuxtLink>

      <!-- Tutup banner -->
      <button
        type="button"
        aria-label="Tutup Smart App Banner"
        class="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-white/55 transition hover:bg-white/10 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
        @click="showSmartAppBanner = false"
      >
        <svg
          viewBox="0 0 24 24"
          class="h-4 w-4"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          aria-hidden="true"
        >
          <path d="M6 6l12 12M18 6L6 18" />
        </svg>
      </button>
    </div>

    <!-- =====================================
         PROMO CONTENT
    ====================================== -->

    <div class="relative px-5 py-20 md:px-10">
      <!-- Dekorasi -->
      <div
        class="pointer-events-none absolute left-1/2 top-0 h-[380px] w-[600px] -translate-x-1/2 rounded-full bg-[#1faf38]/15 blur-[130px]"
      ></div>

      <div class="relative mx-auto max-w-[1280px]">
        <!-- =====================================
             SECTION HEADER
        ====================================== -->

        <div v-reveal class="flex flex-col items-center text-center">
          <h2
            class="font-['Plus_Jakarta_Sans'] text-3xl font-extrabold leading-[1.1] text-[#131B2E] md:text-[48px]"
          >
            Promo Kami Bulan Ini,<br />

            <span class="font-semibold italic text-[#00652c]">
              Di Belanjaan Pasar
            </span>
          </h2>

          <p class="mt-3 max-w-[480px] text-base text-[#131B2E]/60">
            Nikmati penawaran terbaru dan flash sale untuk kebutuhan dapur Anda
            setiap hari.
          </p>
        </div>

        <!-- =====================================
             BENTO PROMO GRID
        ====================================== -->

        <div
          class="mt-12 grid grid-cols-1 gap-4 md:grid-cols-2 lg:auto-rows-[260px] lg:grid-cols-4"
        >
          <!-- =====================================
               A. PROMO UTAMA
          ====================================== -->

          <article
            v-reveal="0"
            class="relative min-h-[440px] overflow-hidden rounded-[28px] bg-white shadow-[0_20px_50px_-24px_rgba(0,101,44,0.35)] md:col-span-2 lg:row-span-2"
          >
            <img
              src="/images/twibbon.png"
              alt=""
              aria-hidden="true"
              class="pointer-events-none absolute inset-0 h-full w-full select-none object-cover"
            />

            <div
              class="relative z-10 flex h-full flex-col items-center justify-center px-10 py-20 text-center md:px-20 lg:py-16"
            >
              <span
                class="rounded-full bg-[#E6F8ED] px-4 py-1.5 text-[12px] font-extrabold uppercase tracking-wider text-[#00652c]"
              >
                Promo Utama
              </span>

              <h3
                class="mt-4 text-3xl font-extrabold leading-[1.1] text-[#131B2E] md:text-[40px]"
              >
                Gratis Ongkir<br />

                <span class="font-semibold italic text-[#00652c]">
                  Pesanan Pertama
                </span>
              </h3>

              <p class="mt-3 max-w-[340px] text-[14.5px] text-[#131B2E]/65">
                Dapatkan poin untuk tukarkan voucher promonya di aplikasi
                Belanjaan Pasar.
              </p>

              <NuxtLink
                :to="VOUCHER_URL"
                class="group/btn mt-5 inline-flex items-center gap-2 rounded-full bg-[#00652c] px-7 py-3 text-[14.5px] font-bold text-white transition duration-300 hover:-translate-y-0.5 hover:bg-[#1faf38] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1faf38]"
              >
                <svg
                  viewBox="0 0 24 24"
                  class="h-5 w-5"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.8"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  aria-hidden="true"
                >
                  <path
                    d="M3 8a2 2 0 012-2h14a2 2 0 012 2v2a2 2 0 000 4v2a2 2 0 01-2 2H5a2 2 0 01-2-2v-2a2 2 0 000-4V8z"
                  />
                  <path d="M14 6v12" stroke-dasharray="2 2.5" />
                </svg>

                <span class="font-semibold"> Buka Aplikasi Sekarang </span>
              </NuxtLink>
            </div>
          </article>

          <!-- =====================================
               B. PENAWARAN TERBARU
          ====================================== -->

          <article
            v-reveal="100"
            class="relative flex flex-col overflow-hidden rounded-[28px] border border-white/10 md:col-span-2 md:flex-row"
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
            <!-- Kiri: Info Promo -->
            <div
              class="flex flex-[1.1] flex-col justify-center px-8 py-8 md:px-9 md:py-0"
            >
              <p
                class="flex items-center gap-3 text-sm font-bold uppercase text-[#A9E6B6]"
              >
                <img src="/icons/vector-line.svg" alt="" class="w-[26px]" />

                Penawaran Terbaru
              </p>

              <h3
                class="mt-3 text-2xl font-extrabold leading-[1.15] text-[#FAF9F5] lg:text-[30px]"
              >
                Stok Dapur Lengkap,<br />

                <span class="font-semibold italic text-[#A9E6B6]">
                  Harga Lebih Hemat
                </span>
              </h3>

              <p class="mt-2 text-[14px] text-[#FAF9F5]/80">
                Beragam produk pilihan dengan harga spesial minggu ini.
              </p>
            </div>

            <!-- Garis pemisah + notch -->
            <div class="relative hidden w-px md:block">
              <div
                class="absolute inset-y-6 left-0 border-l-2 border-dashed border-white/15"
              ></div>

              <span
                class="absolute left-1/2 top-0 z-10 h-7 w-7 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#E6F8ED]"
              ></span>

              <span
                class="absolute bottom-0 left-1/2 z-10 h-7 w-7 -translate-x-1/2 translate-y-1/2 rounded-full bg-[#E6F8ED]"
              ></span>
            </div>

            <div
              class="mx-8 block h-px border-t-2 border-dashed border-white/15 md:hidden"
            ></div>

            <!-- Kanan: Foto -->
            <div class="group relative flex-1 overflow-hidden p-4">
              <div
                class="relative h-full w-full overflow-hidden rounded-[20px] bg-[#003d1a]"
              >
                <img
                  src="/images/penawaran-terbaru.png"
                  alt="Penawaran terbaru Belanjaan Pasar"
                  class="h-[200px] w-full object-cover object-center transition-transform duration-700 group-hover:scale-105 md:h-full"
                  loading="lazy"
                  @error="$event.target.style.display = 'none'"
                />

                <div
                  class="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0b1f14]/10 to-transparent"
                ></div>
              </div>
            </div>
          </article>

          <!-- =====================================
               C. NGEBELANJAIN
          ====================================== -->

          <article
            v-reveal="200"
            class="group relative flex min-h-[240px] flex-col justify-between overflow-hidden rounded-[28px] bg-gradient-to-br from-[#1faf38] to-[#00652c] p-6 text-white"
          >
            <div
              class="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/15 blur-2xl transition-transform duration-500 group-hover:scale-125"
            ></div>

            <span
              class="relative flex h-12 w-12 items-center justify-center rounded-2xl bg-white/20"
            >
              <svg
                viewBox="0 0 24 24"
                class="h-6 w-6"
                fill="none"
                stroke="currentColor"
                stroke-width="1.8"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
              >
                <path d="M6 7h12l1 13H5L6 7z" />
                <path d="M9 7a3 3 0 016 0" />
              </svg>
            </span>

            <div class="relative">
              <h3 class="font-['Nunito'] text-2xl font-extrabold">
                Ngebelanjain
              </h3>

              <p class="mt-1.5 text-[14px] leading-relaxed text-white/85">
                Titip daftar belanja, kami pilihkan produk terbaik.
              </p>

              <a
                :href="
                  waLink(
                    'Halo Belanjaan Pasar, saya ingin menggunakan layanan Ngebelanjain.',
                  )
                "
                target="_blank"
                rel="noopener noreferrer"
                class="mt-4 inline-flex items-center gap-1.5 text-[13.5px] font-bold underline-offset-4 hover:underline"
              >
                Titip Sekarang

                <svg
                  viewBox="0 0 24 24"
                  class="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2.2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  aria-hidden="true"
                >
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </a>
            </div>
          </article>

          <!-- =====================================
               D. JANGKAUAN ANTAR
          ====================================== -->

          <article
            v-reveal="300"
            class="relative flex min-h-[240px] flex-col justify-between overflow-hidden rounded-[28px] border border-[#1faf38]/15 bg-white p-6"
          >
            <span
              class="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E6F8ED] text-[#00652c]"
            >
              <svg
                viewBox="0 0 24 24"
                class="h-6 w-6"
                fill="none"
                stroke="currentColor"
                stroke-width="1.8"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
              >
                <path d="M3 6h11v9H3z" />
                <path d="M14 9h4l3 3v3h-7z" />
                <path d="M5.5 17.5a1.5 1.5 0 103 0 1.5 1.5 0 10-3 0z" />
                <path d="M15.5 17.5a1.5 1.5 0 103 0 1.5 1.5 0 10-3 0z" />
              </svg>
            </span>

            <div>
              <p
                class="font-['Plus_Jakarta_Sans'] text-[28px] font-extrabold leading-tight text-[#000000] sm:text-[32px]"
              >
                Jarak Maksimal

                <span class="text-[#00652c]/80"> 7 km </span>
              </p>

              <h3 class="mt-2 text-[16px] font-bold text-[#131B2E]">
                Antar sampai rumah
              </h3>
            </div>
          </article>
        </div>

        <!-- =====================================
             FLASH SALE
        ====================================== -->

        <div
          id="flash-sale"
          v-reveal
          class="relative mt-4 overflow-hidden rounded-[28px] border border-white/10 p-6 md:mt-6 md:p-10"
          style="
            background-image:
              radial-gradient(
                ellipse at 90% 0%,
                rgba(255, 176, 64, 0.22) 0%,
                rgba(255, 176, 64, 0) 55%
              ),
              radial-gradient(
                ellipse at 0% 100%,
                rgba(31, 175, 56, 0.28) 0%,
                rgba(31, 175, 56, 0) 60%
              ),
              linear-gradient(153deg, #00250f 0%, #003d1a 45%, #00652c 125%);
          "
        >
          <!-- FLASH SALE HEADER -->
          <div
            class="flex flex-col items-start justify-between gap-5 md:flex-row md:items-center"
          >
            <div>
              <h3
                class="font-['Plus_Jakarta_Sans'] text-2xl font-extrabold text-[#FAF9F5] md:text-[32px]"
              >
                Flash Sale
              </h3>

              <p class="mt-1 text-[14px] text-[#FAF9F5]/70">
                Harga spesial, stok terbatas.
              </p>
            </div>

            <!-- Countdown -->
            <div
              class="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-3"
            >
              <p class="text-[13px] font-semibold text-[#A9E6B6]">
                {{ isEnded ? "Flash sale telah berakhir" : "Berakhir dalam" }}
              </p>

              <div class="flex items-center gap-2" role="timer" aria-live="off">
                <template v-for="(unit, i) in countdown" :key="unit.label">
                  <span v-if="i > 0" class="font-bold text-white/40"> : </span>

                  <div
                    class="flex min-w-[58px] flex-col items-center rounded-xl border border-white/10 bg-white/10 px-3 py-2"
                  >
                    <span
                      class="font-mono text-[22px] font-extrabold leading-none tabular-nums text-white"
                    >
                      {{ unit.value }}
                    </span>

                    <span
                      class="mt-1 text-[10px] uppercase tracking-wider text-white/55"
                    >
                      {{ unit.label }}
                    </span>
                  </div>
                </template>
              </div>
            </div>
          </div>

          <!-- =====================================
               FLASH SALE PRODUCT CARDS
          ====================================== -->

          <ul
            class="-mx-2 mt-8 flex snap-x snap-mandatory items-stretch gap-4 overflow-x-auto px-2 pb-3 md:mx-0 md:justify-center lg:grid lg:grid-cols-2 lg:justify-items-center lg:gap-5 lg:overflow-visible lg:px-0 lg:pb-0 xl:grid-cols-4"
          >
            <li
              v-for="p in flashProducts"
              :key="p.id"
              class="w-[280px] shrink-0 snap-start lg:w-full lg:max-w-[300px] xl:max-w-none"
            >
              <article
                class="group flex h-[340px] w-full flex-col overflow-hidden rounded-2xl border border-[#E8EDE9] bg-white p-3.5 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_35px_-16px_rgba(0,37,15,0.3)]"
              >
                <!-- TWIBBON + PRODUCT IMAGE -->
                <div
                  class="relative mx-auto h-[210px] w-[210px] shrink-0 overflow-hidden rounded-xl bg-white"
                >
                  <!-- Twibbon -->
                  <img
                    src="/images/twibbon.png"
                    alt=""
                    aria-hidden="true"
                    class="pointer-events-none absolute inset-0 z-10 h-full w-full select-none object-fill"
                  />

                  <!-- Product Image -->
                  <img
                    :src="p.image"
                    :alt="p.name"
                    class="absolute inset-0 z-20 h-full w-full object-contain p-1 pt-1 transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                    @error="$event.target.style.display = 'none'"
                  />
                </div>

                <!-- PRODUCT INFORMATION -->
                <div class="mt-2 flex min-h-0 flex-1 flex-col px-1">
                  <!-- Product Name + Rating -->
                  <div class="flex min-h-[38px] items-start gap-2">
                    <h4
                      class="line-clamp-2 min-w-0 flex-1 text-[13px] font-bold leading-snug text-[#131B2E]"
                    >
                      {{ p.name }}
                    </h4>

                    <div
                      class="flex shrink-0 items-center gap-0.5 pt-0.5 text-[12px] font-semibold text-[#131B2E]"
                      :aria-label="`Rating ${p.rating} dari 5`"
                    >
                      <svg
                        viewBox="0 0 24 24"
                        class="h-3.5 w-3.5 text-[#FFC83D]"
                        fill="currentColor"
                        aria-hidden="true"
                      >
                        <path
                          d="M12 2.5l2.9 5.88 6.49.94-4.69 4.57 1.11 6.46L12 17.3l-5.81 3.05 1.11-6.46-4.69-4.57 6.49-.94L12 2.5z"
                        />
                      </svg>

                      {{ p.rating }}
                    </div>
                  </div>

                  <!-- Sale Price + Discount -->
                  <div class="mt-2 flex items-center justify-between gap-2">
                    <span
                      class="whitespace-nowrap font-['Plus_Jakarta_Sans'] text-[18px] font-extrabold leading-tight text-[#1FAF38]"
                    >
                      {{ rupiah(p.salePrice) }}
                    </span>

                    <span
                      class="shrink-0 whitespace-nowrap rounded-md bg-[#FFE1E3] px-2 py-1 text-[10px] font-semibold leading-none text-[#E75B65]"
                    >
                      Diskon {{ p.discount }}%
                    </span>
                  </div>

                  <!-- Original Price + Savings -->
                  <div class="mt-2 flex items-center justify-between gap-2">
                    <span
                      class="whitespace-nowrap text-[12px] text-[#131B2E]/45 line-through"
                    >
                      {{ rupiah(p.price) }}
                    </span>

                    <span
                      class="whitespace-nowrap text-[11.5px] font-medium text-[#1FAF38]"
                    >
                      Hemat {{ rupiah(p.price - p.salePrice) }}
                    </span>
                  </div>
                </div>
              </article>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
/* =====================================
   DESKTOP ANNOUNCEMENT MARQUEE
===================================== */

.promo-marquee-track {
  animation: promo-marquee 30s linear infinite;
}

.promo-marquee:hover .promo-marquee-track {
  animation-play-state: paused;
}

@keyframes promo-marquee {
  from {
    transform: translateX(0);
  }

  to {
    transform: translateX(-50%);
  }
}

/* =====================================
   SMART APP BANNER
===================================== */

.smart-app-banner {
  box-sizing: border-box;
}

/* =====================================
   REDUCED MOTION
===================================== */

@media (prefers-reduced-motion: reduce) {
  .promo-marquee-track {
    animation: none;
  }
}
</style>
