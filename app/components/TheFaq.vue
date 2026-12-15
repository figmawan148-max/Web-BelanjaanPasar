<script setup>
import { computed, ref } from "vue";

/* =========================================
   WHATSAPP CONFIGURATION
   ========================================= */

const WHATSAPP_NUMBER = "6288901187261";

const whatsappLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  "Halo Belanjaan Pasar, saya ingin bertanya.",
)}`;

/* =========================================
   FAQ CATEGORY & QUESTIONS
   ========================================= */

const categories = [
  {
    id: "seputar",
    label: "Seputar Belanjaan Pasar",
    items: [
      {
        id: "apa-itu",
        question: "Apa itu Belanjaan Pasar?",
        answer:
          "Belanjaan Pasar adalah layanan belanja kebutuhan pasar secara online yang membantu pelanggan mendapatkan produk dan memenuhi kebutuhan belanja sehari-hari dengan lebih praktis.",
      },
      {
        id: "produk",
        question: "Produk apa saja yang tersedia?",
        answer:
          "Kami menyediakan berbagai kebutuhan pasar, mulai dari ayam, daging, sayuran, dan produk lainnya yang tersedia dalam katalog Belanjaan Pasar.",
      },
    ],
  },
  {
    id: "pemesanan",
    label: "Pemesanan",
    items: [
      {
        id: "cara-pesan",
        question: "Bagaimana cara memesan di Belanjaan Pasar?",
        answer:
          "Pemesanan dapat dilakukan melalui aplikasi Belanjaan Pasar. Pilih produk atau layanan yang dibutuhkan, buat pesanan, lalu ikuti proses konfirmasi dan pembayaran.",
      },
      {
        id: "whatsapp",
        question: "Apakah bisa memesan melalui WhatsApp?",
        answer:
          "Bisa. Pelanggan dapat menghubungi WhatsApp Belanjaan Pasar untuk melakukan pemesanan atau menanyakan ketersediaan produk dan layanan.",
      },
      {
        id: "ngebelanjain",
        question: "Apa itu layanan Ngebelanjain?",
        answer:
          "Ngebelanjain merupakan layanan titip belanja yang membantu pelanggan membeli kebutuhan pasar berdasarkan daftar belanja yang dikirimkan.",
      },
    ],
  },
  {
    id: "layanan",
    label: "Produk & Layanan",
    items: [
      {
        id: "antar",
        question: "Apakah pesanan bisa diantar ke rumah?",
        answer:
          "Bisa. Belanjaan Pasar menyediakan layanan pengiriman ke alamat pelanggan selama masih berada dalam area jangkauan layanan 7 km.",
      },
      {
        id: "stok",
        question: "Apakah semua produk selalu tersedia?",
        answer:
          "Ketersediaan produk dapat berubah sewaktu-waktu. Untuk memastikan produk yang ingin dibeli tersedia, pelanggan dapat memeriksa katalog atau menghubungi kami.",
      },
    ],
  },
  {
    id: "pembayaran",
    label: "Pembayaran & Pengiriman",
    items: [
      {
        id: "total",
        question: "Bagaimana cara mengetahui total pembayaran?",
        answer:
          "Pelanggan dapat memeriksa rincian pesanan, harga produk, dan biaya pengiriman sebelum menyelesaikan pembayaran.",
      },
      {
        id: "wilayah",
        question: "Apakah Belanjaan Pasar melayani semua wilayah?",
        answer:
          "Untuk saat ini, layanan pengiriman Belanjaan Pasar menjangkau area dengan radius maksimal 7 km dari Pasar Alfa Indah. Pastikan alamat tujuan berada dalam jangkauan tersebut sebelum melakukan pemesanan.",
      },
      {
        id: "tidak-sesuai",
        question: "Bagaimana jika pesanan tidak sesuai?",
        answer:
          "Jika terdapat ketidaksesuaian pada pesanan, pelanggan dapat segera menghubungi tim Belanjaan Pasar melalui WhatsApp agar dapat kami periksa dan tindak lanjuti.",
      },
    ],
  },
];

/* =========================================
   FAQ STATE
   ========================================= */

const activeCategoryId = ref(categories[0].id);
const openId = ref(categories[0].items[0].id);

const activeCategory = computed(
  () =>
    categories.find((category) => category.id === activeCategoryId.value) ??
    categories[0],
);

/* =========================================
   FAQ INTERACTION
   ========================================= */

function selectCategory(category) {
  activeCategoryId.value = category.id;
  openId.value = category.items[0].id;
}

function toggle(id) {
  openId.value = openId.value === id ? null : id;
}
</script>

<template>
  <section
    id="faq"
    class="relative overflow-hidden bg-[#E6F8ED] px-5 pt-12 pb-4 md:px-10 md:pt-16 md:pb-4"
  >
    <!-- =====================================
         BACKGROUND DECORATION
         ===================================== -->

    <div
      class="pointer-events-none absolute -right-24 top-20 h-[380px] w-[380px] rounded-full bg-[#1FAF38]/10 blur-[130px]"
    ></div>

    <div
      class="pointer-events-none absolute -left-20 bottom-0 h-[390px] w-[340px] rounded-full bg-[#A9E6B6]/25 blur-[120px]"
    ></div>

    <div class="relative mx-auto max-w-[1280px]">
      <!-- =====================================
           FAQ HERO BANNER
           ===================================== -->

      <div
        v-reveal
        class="relative isolate overflow-hidden rounded-[28px] bg-[#00250F] shadow-[0_24px_55px_-25px_rgba(0,37,15,0.4)] md:rounded-[36px]"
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
        <!-- Decorative Glow -->

        <div
          class="pointer-events-none absolute -bottom-32 -left-20 h-[300px] w-[300px] rounded-full bg-[#1FAF38]/20 blur-[100px]"
        ></div>

        <div
          class="pointer-events-none absolute -right-20 -top-32 h-[280px] w-[280px] rounded-full bg-[#A9E6B6]/10 blur-[90px]"
        ></div>

        <div
          class="relative grid grid-cols-1 items-center gap-8 px-6 py-9 md:px-10 md:py-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-10 lg:px-14 lg:py-12"
        >
          <!-- Hero Text -->

          <div class="relative z-10">
            <p
              class="flex items-center gap-3 text-[11px] font-bold uppercase tracking-[2px] text-[#A9E6B6] md:text-[12px]"
            >
              <span class="h-px w-8 bg-[#A9E6B6]/70"></span>
              Pusat Bantuan
            </p>

            <h2
              class="mt-6 max-w-[520px] font-['Plus_Jakarta_Sans'] text-[34px] font-extrabold leading-[1.12] tracking-[-1.2px] text-[#FAF9F5] md:text-[46px] lg:text-[50px]"
            >
              Punya pertanyaan seputar belanja?

              <span class="mt-1 block font-semibold italic text-[#A9E6B6]">
                Kami siap membantu.
              </span>
            </h2>

            <p
              class="mt-6 max-w-[440px] text-[14px] leading-[1.8] text-[#FAF9F5]/70 md:text-[15px]"
            >
              Temukan jawaban seputar produk, pemesanan, layanan Ngebelanjain,
              pembayaran, dan pengiriman Belanjaan Pasar.
            </p>

            <div class="mt-8 flex flex-wrap items-center gap-3"></div>
          </div>

          <!-- Hero Illustration -->

          <div class="relative mx-auto w-full max-w-[570px] lg:ml-auto">
            <div
              class="pointer-events-none absolute inset-5 rounded-full bg-[#A9E6B6]/20 blur-[65px]"
            ></div>

            <div
              class="relative overflow-hidden rounded-[22px] border border-white/20 bg-[#E6F8ED] p-1.5 shadow-[0_20px_45px_-20px_rgba(0,0,0,0.35)] md:rounded-[26px] md:p-2"
            >
              <img
                src="/images/image-faq.png"
                alt="Ilustrasi FAQ dan pusat bantuan Belanjaan Pasar"
                loading="lazy"
                draggable="false"
                class="block h-auto w-full rounded-[18px] object-contain md:rounded-[20px]"
              />
            </div>
          </div>
        </div>
      </div>

      <!-- =====================================
     FAQ MAIN CONTENT
     ===================================== -->

      <div class="mt-16 flex flex-col gap-10 md:mt-20 md:gap-12">
        <!-- =====================================
       QUESTIONS & ANSWERS - FULL WIDTH
       ===================================== -->

        <div v-reveal class="w-full min-w-0">
          <!-- Questions Header -->

          <div
            class="mb-7 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between"
          >
            <div>
              <p
                class="text-[11px] font-bold uppercase tracking-[1.8px] text-[#1F6B3A]"
              >
                PERTANYAAN & JAWABAN
              </p>

              <h3
                class="mt-2 font-['Plus_Jakarta_Sans'] text-[22px] font-extrabold text-[#131B2E] md:text-[26px]"
              >
                Cari berdasarkan topik
              </h3>
            </div>

            <span class="text-[12px] font-semibold text-[#6B806F]">
              {{ activeCategory.items.length }} pertanyaan
            </span>
          </div>

          <!-- Category Tabs - 4 Columns -->

          <div
            class="mb-8 grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4"
            role="group"
            aria-label="Kategori pertanyaan"
          >
            <button
              v-for="category in categories"
              :key="category.id"
              type="button"
              class="flex min-h-[72px] items-center justify-center rounded-2xl border px-4 py-4 text-center text-[12px] font-bold leading-snug transition-all duration-300 md:text-[13px]"
              :class="
                activeCategoryId === category.id
                  ? 'border-[#1F6B3A] bg-[#1F6B3A] text-white shadow-[0_8px_20px_-10px_rgba(31,107,58,0.6)]'
                  : 'border-[#DCEADF] bg-white/75 text-[#53665A] hover:border-[#1F6B3A]/50 hover:bg-white hover:text-[#1F6B3A]'
              "
              :aria-pressed="activeCategoryId === category.id"
              @click="selectCategory(category)"
            >
              {{ category.label }}
            </button>
          </div>

          <!-- Accordion List -->

          <ul class="flex flex-col">
            <li
              v-for="item in activeCategory.items"
              :key="item.id"
              class="border-b border-[#CFE1D3] first:border-t"
            >
              <!-- Question -->

              <h4>
                <button
                  :id="`faq-button-${item.id}`"
                  type="button"
                  class="group flex w-full items-center justify-between gap-5 py-5 text-left md:py-6"
                  :aria-expanded="openId === item.id"
                  :aria-controls="`faq-panel-${item.id}`"
                  @click="toggle(item.id)"
                >
                  <span
                    class="text-[13px] font-bold leading-relaxed transition-colors duration-200 md:text-[15px]"
                    :class="
                      openId === item.id
                        ? 'text-[#1F6B3A]'
                        : 'text-[#253D2C] group-hover:text-[#1F6B3A]'
                    "
                  >
                    {{ item.question }}
                  </span>

                  <!-- Plus / Minus Icon -->

                  <span
                    class="relative flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all duration-300"
                    :class="
                      openId === item.id
                        ? 'rotate-45 border-[#1F6B3A] bg-[#1F6B3A] text-white'
                        : 'border-[#BBD3C1] bg-white/70 text-[#1F6B3A] group-hover:border-[#1F6B3A]'
                    "
                    aria-hidden="true"
                  >
                    <span class="absolute h-[2px] w-3 bg-current"></span>

                    <span class="absolute h-3 w-[2px] bg-current"></span>
                  </span>
                </button>
              </h4>

              <!-- Answer -->

              <div
                :id="`faq-panel-${item.id}`"
                class="grid transition-[grid-template-rows] duration-300 ease-in-out"
                :class="
                  openId === item.id ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                "
                role="region"
                :aria-labelledby="`faq-button-${item.id}`"
                :aria-hidden="openId !== item.id"
              >
                <div class="min-h-0 overflow-hidden">
                  <p
                    class="max-w-[1000px] pb-6 pr-10 text-[13px] leading-[1.9] text-[#53665A] md:text-[14px]"
                  >
                    {{ item.answer }}
                  </p>
                </div>
              </div>
            </li>
          </ul>

          <!-- FAQ Footer Note -->

          <div
            class="mt-6 flex items-center gap-3 rounded-xl border border-[#DCEADF] bg-white/50 px-4 py-4"
          >
            <span
              class="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#1F6B3A]/10 text-[#1F6B3A]"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                class="h-4 w-4"
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="10" />
                <path d="M12 16v-4" />
                <path d="M12 8h.01" />
              </svg>
            </span>

            <p class="text-[12px] leading-relaxed text-[#53665A]">
              Belum menemukan jawaban yang sesuai? Silakan hubungi tim kami
              melalui WhatsApp.
            </p>
          </div>
        </div>

        <!-- =====================================
       LEFT INFORMATION - MOVED BELOW
       ===================================== -->

        <div
          v-reveal="100"
          class="relative grid grid-cols-1 items-center gap-6 overflow-hidden rounded-[24px] border border-white/80 bg-white/65 p-6 shadow-[0_8px_30px_-18px_rgba(19,27,46,0.13)] backdrop-blur-md md:grid-cols-[1fr_auto] md:p-9"
        >
          <!-- Decorative Glow -->

          <div
            class="pointer-events-none absolute -right-10 -top-20 h-52 w-52 rounded-full bg-[#A9E6B6]/20 blur-[70px]"
          ></div>

          <!-- Information Text -->

          <div class="relative z-10">
            <p
              class="flex items-center gap-3 text-[11px] font-bold uppercase tracking-[1.8px] text-[#1F6B3A]"
            >
              <span class="h-px w-7 bg-[#A67C3D]"></span>
              Informasi & Dukungan
            </p>

            <h3
              class="mt-3 font-['Plus_Jakarta_Sans'] text-[22px] font-extrabold text-[#131B2E] md:text-[26px]"
            >
              Masih butuh bantuan?
            </h3>

            <p
              class="mt-3 max-w-[720px] text-[13px] leading-[1.8] text-[#53665A] md:text-[14px]"
            >
              Tim Belanjaan Pasar siap membantu menjawab pertanyaan dan
              memberikan informasi lebih lanjut.
            </p>

            <!-- Small Note -->

            <p
              class="mt-4 flex items-start gap-2 text-[12px] leading-relaxed text-[#6B806F]"
            >
              <span class="mt-0.5 font-bold text-[#1F6B3A]">i</span>
              Kami akan berusaha memberikan informasi yang jelas agar pengalaman
              belanjamu lebih mudah.
            </p>
          </div>

          <!-- Contact Button -->

          <div class="relative z-10 w-full md:w-auto">
            <a
              :href="whatsappLink"
              target="_blank"
              rel="noopener noreferrer"
              class="group inline-flex h-12 w-full items-center justify-center gap-3 rounded-xl bg-[#1F6B3A] px-7 text-[13px] font-bold text-white shadow-[0_10px_20px_-10px_rgba(31,107,58,0.6)] transition-all duration-300 hover:-translate-y-1 hover:bg-[#164F2B] md:w-auto"
            >
              Hubungi Tim Kami

              <img
                src="/icons/icon-arrow-white.svg"
                alt=""
                aria-hidden="true"
                class="h-4 w-4 object-contain transition-transform duration-300 group-hover:translate-x-1"
              />
            </a>
          </div>
        </div>
      </div>
      <!-- END FAQ MAIN CONTENT -->
    </div>
  </section>
</template>
