<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from "vue";

import { GOOGLE_PLAY_URL, isAppAvailable } from "~/utils/app-links";

// =====================================
// APP LINK
// =====================================

const appAvailable = Boolean(
  isAppAvailable &&
  typeof GOOGLE_PLAY_URL === "string" &&
  GOOGLE_PLAY_URL.trim().length > 0,
);

const googlePlayUrl = GOOGLE_PLAY_URL;

// Mempertahankan state Smart App Banner
// yang digunakan bersama oleh TheNavbar.vue.
useState("smart-app-banner-visible-v2", () => true);

// =====================================
// CAMPAIGN PREVIEW CONFIGURATION
// =====================================

// true  = tampilkan campaign dummy untuk preview.
// false = tampilkan mode Keunggulan Layanan.
//
// Saat campaign aktual sudah tersedia, ganti data dummy
// dengan data dari backend/database.

const USE_DUMMY_CAMPAIGN_PREVIEW = false;

// =====================================
// DUMMY CAMPAIGN DATA
// =====================================

// SELURUH DATA DI BAWAH INI HANYA SIMULASI.
// Bukan informasi promo, harga, atau stok aktual.

const demoCampaign = {
  status: "preview",
  isDemo: true,

  name: "Flash Sale Produk Pilihan",

  benefit:
    "Harga spesial untuk pilihan produk kebutuhan dapur selama periode campaign.",

  startsAt: "2026-12-20T00:00:00+07:00",
  endsAt: "2026-12-27T23:59:59+07:00",

  products: [
    {
      id: 1,
      name: "Ati Ampela Ayam Besar",
      image: "/images/ati-ampela.png",
      normalPrice: 30000,
      salePrice: 27000,
      stock: 10,
    },
    {
      id: 2,
      name: "Ayam Kampung Biang",
      image: "/images/ayam-kampung-biang.png",
      normalPrice: 220000,
      salePrice: 209000,
      stock: 8,
    },
    {
      id: 3,
      name: "Fillet Paha / Boneless Paha / BLP",
      image: "/images/fillet-paha.png",
      normalPrice: 260000,
      salePrice: 249000,
      stock: 12,
    },
    {
      id: 4,
      name: "Ayam Pejantan Ukuran Kecil",
      image: "/images/ayam-pejantan.png",
      normalPrice: 100000,
      salePrice: 89000,
      stock: 6,
    },
  ],

  terms: [
    "Periode promo berlangsung sesuai tanggal yang tercantum pada campaign.",
    "Harga promo hanya berlaku untuk produk yang terdaftar dalam campaign.",
    "Promo mengikuti ketersediaan stok produk.",
    "Pemesanan dan konfirmasi penawaran dilakukan melalui aplikasi Belanjaan Pasar.",
  ],
};

// Pilih data campaign yang akan ditampilkan.
const campaign = USE_DUMMY_CAMPAIGN_PREVIEW ? demoCampaign : null;

// =====================================
// CAMPAIGN DATE VALIDATION
// =====================================

const now = ref(0);

const parseCampaignDate = (value) => {
  if (typeof value !== "string") return null;

  // Tanggal harus memiliki zona waktu eksplisit.
  // Contoh: 2026-12-20T00:00:00+07:00

  const hasTimezone = /(?:Z|[+-]\d{2}:\d{2})$/i.test(value);

  if (!hasTimezone) return null;

  const timestamp = Date.parse(value);

  return Number.isFinite(timestamp) ? timestamp : null;
};

const campaignStart = computed(() => parseCampaignDate(campaign?.startsAt));

const campaignEnd = computed(() => parseCampaignDate(campaign?.endsAt));

// =====================================
// CAMPAIGN PRODUCT VALIDATION
// =====================================

const campaignProducts = computed(() => {
  if (!Array.isArray(campaign?.products)) {
    return [];
  }

  return campaign.products.filter((product) => {
    if (!product || typeof product !== "object") {
      return false;
    }

    const normalPrice = Number(product.normalPrice);
    const salePrice = Number(product.salePrice);
    const stock = Number(product.stock);

    const validIdentity =
      product.id !== undefined &&
      product.id !== null &&
      typeof product.name === "string" &&
      product.name.trim().length > 0 &&
      typeof product.image === "string" &&
      product.image.trim().length > 0;

    const validPrice =
      Number.isFinite(normalPrice) &&
      normalPrice > 0 &&
      Number.isFinite(salePrice) &&
      salePrice > 0 &&
      salePrice < normalPrice;

    const validStock = Number.isFinite(stock) && stock > 0;

    return validIdentity && validPrice && validStock;
  });
});

// =====================================
// CAMPAIGN TERMS VALIDATION
// =====================================

const campaignTerms = computed(() => {
  if (!Array.isArray(campaign?.terms)) {
    return [];
  }

  return campaign.terms.filter(
    (term) => typeof term === "string" && term.trim().length > 0,
  );
});

// =====================================
// CAMPAIGN STATUS
// =====================================

const isCampaignActive = computed(() => {
  if (!campaign || now.value <= 0) {
    return false;
  }

  const validCampaignInformation =
    typeof campaign.name === "string" &&
    campaign.name.trim().length > 0 &&
    typeof campaign.benefit === "string" &&
    campaign.benefit.trim().length > 0;

  const validCampaignContent =
    campaignProducts.value.length > 0 &&
    campaignTerms.value.length > 0;

  const validCampaignPeriod =
    campaignStart.value !== null &&
    campaignEnd.value !== null &&
    campaignEnd.value > campaignStart.value;

  // MODE PREVIEW:
  // Selalu tampil selama data dummy valid.
  // Tidak terikat periode tanggal.
  if (
    USE_DUMMY_CAMPAIGN_PREVIEW &&
    campaign.isDemo === true &&
    campaign.status === "preview"
  ) {
    return (
      validCampaignInformation &&
      validCampaignContent
    );
  }

  // MODE PRODUKSI:
  // Hanya campaign aktual yang published
  // dan masih berada dalam periode berlaku.
  const isPublishedCampaign =
    campaign.status === "published" &&
    campaign.isDemo !== true;

  return (
    isPublishedCampaign &&
    validCampaignInformation &&
    validCampaignContent &&
    validCampaignPeriod &&
    now.value >= campaignStart.value &&
    now.value < campaignEnd.value
  );
});

// Campaign simulasi tidak boleh mengarah ke store.
// Campaign aktual baru dapat aktif jika link aplikasi tersedia.

const campaignCtaAvailable = computed(
  () => appAvailable && isCampaignActive.value && campaign?.isDemo !== true,
);

// =====================================
// CAMPAIGN DATE FORMATTING
// =====================================

const formatCampaignDate = (value) => {
  const timestamp = parseCampaignDate(value);

  if (timestamp === null) return "-";

  const formatted = new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
    timeZone: "Asia/Jakarta",
  }).format(new Date(timestamp));

  return `${formatted} WIB`;
};

// =====================================
// CAMPAIGN COUNTDOWN
// =====================================

const remaining = computed(() => {
  if (!isCampaignActive.value || campaignEnd.value === null) {
    return 0;
  }

  return Math.max(0, campaignEnd.value - now.value);
});

const countdown = computed(() => {
  const totalSeconds = Math.floor(remaining.value / 1000);

  const days = Math.floor(totalSeconds / 86400);

  const hours = Math.floor((totalSeconds % 86400) / 3600);

  const minutes = Math.floor((totalSeconds % 3600) / 60);

  const seconds = totalSeconds % 60;

  const pad = (value) => String(value).padStart(2, "0");

  return [
    {
      label: "Hari",
      value: pad(days),
    },
    {
      label: "Jam",
      value: pad(hours),
    },
    {
      label: "Menit",
      value: pad(minutes),
    },
    {
      label: "Detik",
      value: pad(seconds),
    },
  ];
});

// =====================================
// PRICE FORMAT
// =====================================

const rupiah = (number) => `Rp ${Number(number).toLocaleString("id-ID")}`;

const discountPercentage = (product) => {
  const normalPrice = Number(product.normalPrice);
  const salePrice = Number(product.salePrice);

  return Math.round(((normalPrice - salePrice) / normalPrice) * 100);
};

// =====================================
// CAMPAIGN TIMER
// =====================================

let timer = null;

onMounted(() => {
  now.value = Date.now();

  if (campaign) {
    timer = setInterval(() => {
      now.value = Date.now();
    }, 1000);
  }
});

onBeforeUnmount(() => {
  if (timer !== null) {
    clearInterval(timer);
    timer = null;
  }
});
</script>

<template>
  <!-- =====================================
       PROMO SECTION
  ====================================== -->

  <section id="promo" class="relative overflow-clip bg-[#E6F8ED]">
    <div class="relative px-5 py-20 md:px-10">
      <!-- DEKORASI -->
      <div
        class="pointer-events-none absolute left-1/2 top-0 h-[380px] w-[600px] -translate-x-1/2 rounded-full bg-[#1faf38]/15 blur-[130px]"
      ></div>

      <div class="relative mx-auto max-w-[1280px]">
        <!-- =====================================
             MODE 1: CAMPAIGN AKTIF
        ====================================== -->

        <template v-if="isCampaignActive">
          <!-- SECTION HEADER -->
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
              Nikmati penawaran terbaru dan flash sale untuk kebutuhan dapur
              Anda setiap hari.
            </p>
          </div>

          <!-- =====================================
               CAMPAIGN HERO / BANNER
          ====================================== -->

          <article
            v-reveal="100"
            class="relative mt-12 overflow-hidden rounded-[28px] border border-white/10 p-6 md:p-10"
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
            <!-- TWIBBON DECORATION -->
            <img
              src="/images/twibbon.png"
              alt=""
              aria-hidden="true"
              class="pointer-events-none absolute inset-0 h-full w-full select-none object-cover opacity-[0.16]"
            />

            <div
              class="relative z-10 grid grid-cols-1 gap-10 lg:grid-cols-[1fr_auto] lg:items-center"
            >
              <!-- INFORMASI CAMPAIGN -->
              <div>
                <!-- CAMPAIGN STATUS -->
                <div
                  class="inline-flex items-center gap-2 rounded-full border border-[#A9E6B6]/30 bg-[#A9E6B6]/15 px-4 py-2 text-[11px] font-extrabold uppercase tracking-wider text-[#A9E6B6]"
                >
                  <span class="h-2 w-2 rounded-full bg-[#A9E6B6]"></span>

                  {{
                    campaign.isDemo
                      ? "Preview Campaign · Data Simulasi"
                      : "Campaign Aktif"
                  }}
                </div>

                <!-- CAMPAIGN NAME -->
                <h3
                  class="mt-6 max-w-[700px] font-['Plus_Jakarta_Sans'] text-3xl font-extrabold leading-[1.1] text-[#FAF9F5] md:text-[48px]"
                >
                  {{ campaign.name }}
                </h3>

                <!-- MAIN BENEFIT -->
                <p
                  class="mt-4 max-w-[620px] text-[17px] leading-relaxed text-[#A9E6B6] md:text-[19px]"
                >
                  {{ campaign.benefit }}
                </p>

                <!-- CAMPAIGN PERIOD -->
                <div class="mt-7">
                  <p
                    class="text-[11px] font-bold uppercase tracking-[2px] text-[#A9E6B6]/70"
                  >
                    Masa Berlaku
                  </p>

                  <p
                    class="mt-2 text-sm font-semibold leading-relaxed text-[#FAF9F5] md:text-base"
                  >
                    {{ formatCampaignDate(campaign.startsAt) }}

                    <span class="mx-1 text-[#A9E6B6]"> — </span>

                    {{ formatCampaignDate(campaign.endsAt) }}
                  </p>

                  <p
                    v-if="campaign.isDemo"
                    class="mt-2 text-[11px] leading-relaxed text-[#FAF9F5]/55"
                  >
                    Tanggal dan penawaran ini hanya untuk simulasi tampilan,
                    bukan promo aktual.
                  </p>
                </div>
              </div>

              <!-- COUNTDOWN -->
              <div
                class="rounded-[22px] border border-white/10 bg-white/[0.08] p-5 backdrop-blur-md lg:min-w-[300px]"
              >
                <p
                  class="text-center text-[12px] font-bold uppercase tracking-wider text-[#A9E6B6]"
                >
                  Berakhir Dalam
                </p>

                <div class="mt-4 grid grid-cols-4 gap-2">
                  <div
                    v-for="unit in countdown"
                    :key="unit.label"
                    class="flex min-w-0 flex-col items-center rounded-xl border border-white/10 bg-white/10 px-1 py-3"
                  >
                    <span
                      class="font-mono text-xl font-extrabold leading-none tabular-nums text-white sm:text-2xl"
                    >
                      {{ unit.value }}
                    </span>

                    <span
                      class="mt-2 text-[9px] uppercase tracking-wider text-white/55"
                    >
                      {{ unit.label }}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <!-- CAMPAIGN CTA -->
            <div class="relative z-10 mt-8 border-t border-white/15 pt-6">
              <!-- APLIKASI TERSEDIA DAN CAMPAIGN AKTUAL -->
              <a
                v-if="campaignCtaAvailable"
                :href="googlePlayUrl"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Lihat penawaran campaign di aplikasi Belanjaan Pasar"
                class="group inline-flex min-h-12 items-center gap-3 rounded-full bg-[#A9E6B6] px-6 py-3 text-[14px] font-bold text-[#003D1A] transition-all duration-300 hover:-translate-y-0.5 hover:bg-white hover:shadow-[0_10px_25px_-8px_rgba(0,0,0,0.3)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                Lihat Penawaran di Aplikasi

                <svg
                  viewBox="0 0 24 24"
                  class="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  aria-hidden="true"
                >
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </a>

              <!-- PREVIEW ATAU APLIKASI BELUM TERSEDIA -->
              <button
                v-else
                type="button"
                disabled
                aria-label="Penawaran aplikasi belum tersedia"
                :title="
                  campaign.isDemo
                    ? 'Data campaign hanya simulasi'
                    : 'Aplikasi Belanjaan Pasar segera hadir'
                "
                class="inline-flex min-h-12 cursor-not-allowed items-center gap-3 rounded-full bg-[#A9E6B6] px-6 py-3 text-[14px] font-bold text-[#003D1A] opacity-75"
              >
                Lihat Penawaran di Aplikasi

                <svg
                  viewBox="0 0 24 24"
                  class="h-5 w-5"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  aria-hidden="true"
                >
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </button>
            </div>
          </article>

          <!-- =====================================
               CAMPAIGN PRODUCTS
          ====================================== -->

          <div v-reveal="200" class="mt-12">
            <!-- PRODUCT HEADER -->
            <div
              class="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between"
            >
              <div>
                <p
                  class="text-[12px] font-bold uppercase tracking-[2px] text-[#1F6B3A]"
                >
                  Produk Pilihan
                </p>

                <h3
                  class="mt-2 font-['Plus_Jakarta_Sans'] text-2xl font-extrabold text-[#131B2E] md:text-[32px]"
                >
                  Produk dalam Campaign
                </h3>
              </div>

              <p class="text-[13px] text-[#131B2E]/55">
                Harga mengikuti ketentuan campaign.
              </p>
            </div>

            <!-- PRODUCT GRID -->
            <ul
              class="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
            >
              <li v-for="product in campaignProducts" :key="product.id">
                <article
                  class="group flex h-full flex-col overflow-hidden rounded-[22px] border border-[#E8EDE9] bg-white p-4 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_35px_-16px_rgba(0,37,15,0.3)]"
                >
                  <!-- PRODUCT IMAGE -->
                  <div
                    class="relative mx-auto aspect-square w-full overflow-hidden rounded-xl bg-[#F6FAF6]"
                  >
                    <!-- TWIBBON -->
                    <img
                      src="/images/twibbon.png"
                      alt=""
                      aria-hidden="true"
                      class="pointer-events-none absolute inset-0 z-10 h-full w-full select-none object-fill"
                    />

                    <!-- PRODUCT -->
                    <img
                      :src="product.image"
                      :alt="product.name"
                      class="absolute inset-0 z-20 h-full w-full object-contain p-3 transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                      @error="$event.target.style.display = 'none'"
                    />

                    <!-- DISCOUNT BADGE -->
                    <span
                      class="absolute left-3 top-3 z-30 rounded-md bg-[#FFE1E3] px-2.5 py-1.5 text-[11px] font-bold text-[#E75B65]"
                    >
                      Diskon {{ discountPercentage(product) }}%
                    </span>
                  </div>

                  <!-- PRODUCT INFORMATION -->
                  <div class="mt-4 flex flex-1 flex-col">
                    <h4
                      class="line-clamp-2 min-h-[40px] text-[14px] font-bold leading-snug text-[#131B2E]"
                    >
                      {{ product.name }}
                    </h4>

                    <!-- SALE PRICE -->
                    <div class="mt-3">
                      <p
                        class="font-['Plus_Jakarta_Sans'] text-[20px] font-extrabold leading-tight text-[#1FAF38]"
                      >
                        {{ rupiah(product.salePrice) }}
                      </p>

                      <p
                        class="mt-1 text-[12px] text-[#131B2E]/45 line-through"
                      >
                        {{ rupiah(product.normalPrice) }}
                      </p>
                    </div>

                    <!-- SAVING -->
                    <p class="mt-3 text-[12px] font-semibold text-[#1FAF38]">
                      Hemat
                      {{
                        rupiah(
                          Number(product.normalPrice) -
                            Number(product.salePrice),
                        )
                      }}
                    </p>
                  </div>
                </article>
              </li>
            </ul>
          </div>

          <!-- =====================================
               TERMS AND CONDITIONS
          ====================================== -->

          <div
            v-reveal="300"
            class="mt-8 rounded-[22px] border border-[#1faf38]/15 bg-white p-6 md:p-8"
          >
            <div class="flex items-center gap-3">
              <span
                class="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E6F8ED] text-[#00652c]"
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
                  <path d="M8 6h13M8 12h13M8 18h13" />
                  <path d="M3 6h.01M3 12h.01M3 18h.01" />
                </svg>
              </span>

              <h3
                class="font-['Plus_Jakarta_Sans'] text-xl font-extrabold text-[#131B2E]"
              >
                Syarat dan Ketentuan
              </h3>
            </div>

            <ul class="mt-5 space-y-3">
              <li
                v-for="(term, index) in campaignTerms"
                :key="index"
                class="flex items-start gap-3 text-[13.5px] leading-relaxed text-[#131B2E]/70"
              >
                <span
                  class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1FAF38]"
                ></span>

                {{ term }}
              </li>
            </ul>

            <p
              v-if="campaign.isDemo"
              class="mt-5 border-t border-[#1faf38]/10 pt-4 text-[11px] leading-relaxed text-[#131B2E]/45"
            >
              Catatan: Seluruh produk, harga, diskon, tanggal, dan ketentuan
              pada tampilan ini adalah data simulasi untuk preview desain.
            </p>
          </div>
        </template>

        <!-- =====================================
             MODE 2: KEUNGGULAN LAYANAN
        ====================================== -->

        <template v-else>
          <!-- SECTION HEADER -->
          <div v-reveal class="flex flex-col items-center text-center">
            <p
              class="flex items-center gap-3 text-[12px] font-bold uppercase tracking-[3px] text-[#1F6B3A]"
            >
              <span class="h-px w-5 bg-[#A67C3D]"></span>
              Keunggulan Layanan
              <span class="h-px w-5 bg-[#A67C3D]"></span>
            </p>

            <h2
              class="mt-4 font-['Plus_Jakarta_Sans'] text-3xl font-extrabold leading-[1.1] text-[#131B2E] md:text-[48px]"
            >
              Ngebelanjain & Antar<br />

              <span class="font-semibold italic text-[#00652c]">
                Sampai Rumah
              </span>
            </h2>

            <p class="mt-3 max-w-[480px] text-base text-[#131B2E]/60">
              Titip daftar belanja, kami pilihkan produk terbaik.
            </p>
          </div>

          <!-- =====================================
               SERVICE BENTO GRID
          ====================================== -->

          <div
            class="mt-12 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4"
          >
            <!-- A. NGEBELANJAIN -->
            <article
              v-reveal="0"
              class="group relative flex min-h-[280px] flex-col justify-between overflow-hidden rounded-[28px] bg-gradient-to-br from-[#1faf38] to-[#00652c] p-7 text-white md:col-span-2"
            >
              <div
                class="pointer-events-none absolute -right-10 -top-10 h-48 w-48 rounded-full bg-white/15 blur-2xl transition-transform duration-500 group-hover:scale-125"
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

              <div class="relative mt-8">
                <h3
                  class="font-['Plus_Jakarta_Sans'] text-2xl font-extrabold md:text-[30px]"
                >
                  Ngebelanjain
                </h3>

                <p
                  class="mt-2 max-w-[390px] text-[14px] leading-relaxed text-white/85"
                >
                  Titip daftar belanja, kami pilihkan produk terbaik.
                </p>
              </div>
            </article>

            <!-- B. JANGKAUAN ANTAR -->
            <article
              v-reveal="100"
              class="relative flex min-h-[280px] flex-col justify-between overflow-hidden rounded-[28px] border border-[#1faf38]/15 bg-white p-7"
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
                <h3
                  class="font-['Plus_Jakarta_Sans'] text-[26px] font-extrabold leading-tight text-[#131B2E]"
                >
                  Jarak Maksimal
                </h3>
                <span
                  class="font-['Plus_Jakarta_Sans'] text-[26px] font-extrabold text-[#00652c]"
                >
                  7 km
                </span>

                <h3 class="mt-3 text-[16px] font-bold text-[#131B2E]">
                  Antar sampai rumah
                </h3>

                <p class="mt-2 text-[12px] leading-relaxed text-[#131B2E]/55">
                  Antar ke rumah radius 7 km dari Pasar Alfa Indah.
                </p>
              </div>
            </article>

            <!-- C. METODE PEMBAYARAN -->
            <article
              v-reveal="200"
              class="relative flex min-h-[300px] flex-col justify-between overflow-hidden rounded-[28px] border border-[#1faf38]/15 bg-white p-7"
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
                  <rect x="2.5" y="5" width="19" height="14" rx="2" />
                  <path d="M2.5 10h19" />
                  <path d="M6 15h4" />
                </svg>
              </span>

              <div>
                <h3
                  class="font-['Plus_Jakarta_Sans'] text-[23px] font-extrabold leading-tight text-[#131B2E]"
                >
                  Pilihan Pembayaran
                </h3>

                <p class="mt-3 text-[13px] leading-relaxed text-[#131B2E]/65">
                  Bayar dengan Transfer BCA, QRIS, atau COD.
                </p>

                <div class="mt-5 flex flex-wrap items-center gap-5">
                  <img
                    src="/icons/icons-bca.svg"
                    alt="BCA"
                    class="h-17 w-auto max-w-[68px] object-contain"
                  />

                  <img
                    src="/icons/icons-qris.svg"
                    alt="QRIS"
                    class="h-17 w-auto max-w-[68px] object-contain"
                  />

                  <img
                    src="/icons/icons-cod.svg"
                    alt="QRIS"
                    class="h-17 w-auto max-w-[68px] object-contain"
                  />
                </div>
              </div>
            </article>
          </div>

          <!-- =====================================
               ORDER INFORMATION
          ====================================== -->

          <div
            v-reveal="300"
            class="mt-6 flex flex-col items-center justify-between gap-5 rounded-[24px] border border-[#1faf38]/15 bg-white p-6 text-center sm:flex-row sm:text-left md:px-8"
          >
            <div>
              <h3
                class="font-['Plus_Jakarta_Sans'] text-lg font-extrabold text-[#131B2E]"
              >
                Pesan lewat aplikasi Belanjaan Pasar
              </h3>

              <p class="mt-1 text-[13px] text-[#131B2E]/55">
                Nikmati kemudahan memenuhi kebutuhan belanja harian melalui
                aplikasi.
              </p>
            </div>

            <!-- APLIKASI TERSEDIA -->
            <a
              v-if="appAvailable"
              :href="googlePlayUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-full bg-[#00652c] px-6 py-3 text-[13px] font-bold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#1faf38] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1faf38] focus-visible:ring-offset-2"
            >
              Buka Aplikasi

              <svg
                viewBox="0 0 24 24"
                class="h-4 w-4"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
              >
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </a>

            <!-- APLIKASI BELUM TERSEDIA -->
            <button
              v-else
              type="button"
              disabled
              title="Aplikasi Belanjaan Pasar segera hadir"
              class="inline-flex min-h-11 shrink-0 cursor-not-allowed items-center justify-center gap-2 rounded-full bg-[#00652c] px-6 py-3 text-[13px] font-bold text-white opacity-75"
            >
              Aplikasi Segera Hadir
            </button>
          </div>
        </template>
      </div>
    </div>
  </section>
</template>

<style scoped>
/* =====================================
   REDUCED MOTION
===================================== */

@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    scroll-behavior: auto !important;
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
</style>
