<template>
  <section
    id="cara-pesan"
    class="relative overflow-hidden bg-[#00250f] px-5 py-20 md:px-10 md:py-28"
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
    <div class="relative mx-auto max-w-[1280px]">
      <!-- =====================================
           HEADER
      ===================================== -->

      <div v-reveal class="mb-10 md:mb-12">
        <p
          class="mb-3 flex items-center gap-[10px] text-xs font-bold uppercase tracking-[1.92px] text-[#A9E6B6]"
        >
          <span class="h-px w-8 bg-[#A9E6B6]/70"></span>
          Cara Pesan
        </p>

        <h2
          class="max-w-[900px] font-['Plus_Jakarta_Sans'] text-3xl font-extrabold leading-[1.1] tracking-[-2px] text-[#FAF9F5] md:text-[48px]"
        >
          Belanja kebutuhan pasar
          <span class="font-semibold italic text-[#A9E6B6]">
            jadi lebih mudah.
          </span>
        </h2>
      </div>

      <!-- =====================================
           EMPAT LANGKAH PEMESANAN
      ===================================== -->

      <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div
          v-for="(step, index) in steps"
          :key="step.number"
          v-reveal="index * 80"
          class="group relative flex min-h-[250px] flex-col overflow-hidden rounded-[20px] border border-white/10 bg-white/[0.05] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#1FAF38]/40 hover:bg-white/[0.09] md:p-7"
        >
          <!-- Icon + Number -->
          <div class="flex items-center justify-between">
            <span
              class="flex h-11 w-11 items-center justify-center rounded-xl border border-[#1FAF38]/20 bg-[#1FAF38]/15 text-[#A9E6B6] transition-all duration-300 group-hover:bg-[#1FAF38] group-hover:text-[#0B1F14]"
            >
              <!-- Icon 01 -->
              <img
                v-if="index === 0"
                src="/icons/icon-trust-white.svg"
                alt=""
                class="h-5 w-5 object-contain"
              />

              <!-- Icon 02 -->
              <img
                v-else-if="index === 1"
                src="/icons/icon-location.svg"
                alt=""
                class="h-5 w-5 object-contain"
              />

              <!-- Icon 03 -->
              <img
                v-else-if="index === 2"
                src="/icons/icon-create.svg"
                alt=""
                class="h-5 w-5 object-contain"
              />

              <!-- Icon 04 -->
              <img
                v-else
                src="/icons/icon-checklist.svg"
                alt=""
                class="h-5 w-5 object-contain"
              />
            </span>

            <span
              class="font-['Plus_Jakarta_Sans'] text-[32px] font-extrabold tracking-[-1.5px] text-[#FAF9F5]"
            >
              {{ step.number }}
            </span>
          </div>

          <!-- Step Label -->
          <p
            class="mt-7 text-[11px] font-bold uppercase tracking-[1.6px] text-[#A9E6B6]"
          >
            Langkah {{ step.number }}
          </p>

          <!-- Title -->
          <h3
            class="mt-2 font-['Plus_Jakarta_Sans'] text-[17px] font-extrabold leading-snug tracking-[-0.3px] text-[#FAF9F5] md:text-[18px]"
          >
            {{ step.title }}
          </h3>

          <!-- Description -->
          <p
            class="mt-2 text-[13px] leading-[1.7] text-[#FAF9F5]/65 md:text-[14px]"
          >
            {{ step.desc }}
          </p>
        </div>
      </div>

      <!-- =====================================
           CTA FITUR NGEBELANJAIN
      ===================================== -->

      <div
        class="relative mt-14 grid grid-cols-1 items-center gap-8 overflow-hidden rounded-[26px] bg-[#E6F8ED] p-7 shadow-[0_1px_2px_rgba(19,27,46,0.04),0_12px_32px_-12px_rgba(19,27,46,0.14)] md:mt-16 md:gap-6 md:p-10 lg:min-h-[740px] lg:grid-cols-[0.95fr_1.05fr] lg:gap-8 lg:p-14"
      >
        <!-- =====================================
             CTA TEXT
        ===================================== -->

        <div v-reveal class="relative z-10 flex flex-col justify-center">
          <!-- Eyebrow -->
          <p
            class="flex items-center gap-3 text-xs font-bold uppercase tracking-[1.92px] text-[#137A32]"
          >
            <span class="h-px w-8 bg-[#137A32]/60"></span>
            Fitur Ngebelanjain
          </p>

          <!-- Heading -->
          <h3
            class="mt-5 max-w-[520px] font-['Plus_Jakarta_Sans'] text-3xl font-extrabold leading-[1.1] tracking-[-1.2px] text-[#131B2E] md:text-[40px]"
          >
            Daftar belanja sudah ada?
            <span class="font-semibold italic text-[#00652C]">
              Yuk mulai sekarang.
            </span>
          </h3>

          <!-- Description -->
          <p
            class="mt-5 max-w-[420px] text-[14px] leading-[1.8] text-[#131B2E]/70 md:text-base"
          >
            Temukan produk pilihan, manfaatkan layanan ngebelanjain, dan nikmati
            kemudahan untuk kebutuhan sehari-hari.
          </p>

          <!-- CTA Button -->
          <button
            type="button"
            class="group mt-8 inline-flex h-12 w-fit cursor-pointer items-center justify-center gap-[10px] rounded-xl bg-[#137A32] px-6 text-[15px] font-bold tracking-[-0.075px] text-white shadow-[0_10px_12px_rgba(0,101,44,0.35)] transition-all duration-300 hover:-translate-y-1 hover:bg-[#00652C] hover:shadow-[0_12px_30px_-5px_rgba(0,101,44,0.35)]"
            @click="showDialog = true"
          >
            Coba Fitur

            <img
              src="/icons/icon-arrow-white.svg"
              alt=""
              aria-hidden="true"
              class="h-[18px] w-[18px] object-contain transition-transform duration-300 group-hover:translate-x-1"
            />
          </button>
        </div>

        <!-- =====================================
             APP MOCKUP
             BOUNCE ANIMATION
        ===================================== -->

        <div
          v-reveal="150"
          class="relative mx-auto aspect-[590/640] w-full max-w-[570px]"
        >
          <!-- Green Glow Behind Mockups -->
          <div
            class="pointer-events-none absolute left-1/2 top-1/2 h-[75%] w-[85%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#1FAF38]/15 blur-[70px]"
          ></div>

          <!-- =====================================
               MOCKUP 1: DAFTAR BELANJA
               POSISI BELAKANG / KIRI
          ===================================== -->

          <div
            class="howto-mockup-bounce howto-mockup-bounce--back absolute left-[1%] top-[7%] z-10 w-[45%] max-w-[330px]"
          >
            <img
              src="/images/hero-app-ngebelanjain.png"
              alt="Preview aplikasi Ngebelanjain untuk membuat daftar belanja dan memilih opsi pengiriman"
              draggable="false"
              class="h-auto w-full -rotate-[9deg] select-none object-contain transition-transform duration-500 hover:-translate-y-1"
            />
          </div>

          <!-- =====================================
               MOCKUP 2: PESANAN KOSONG
               POSISI DEPAN / KANAN
          ===================================== -->

          <div
            class="howto-mockup-bounce howto-mockup-bounce--front absolute left-[39%] top-[-4%] z-20 w-[55%] max-w-[375px]"
          >
            <img
              src="/images/hero-app-blank-ngebelanjain.png"
              alt="Preview halaman pesanan kosong pada aplikasi Ngebelanjain"
              draggable="false"
              class="h-auto w-full rotate-[9deg] select-none object-contain transition-transform duration-500 hover:-translate-y-1"
            />
          </div>
        </div>
        <!-- END APP IMAGE -->
      </div>
      <!-- END CTA PANEL -->
    </div>

    <!-- Dialog Coba Fitur Ngebelanjain -->
    <NgebelanjainDialog v-model="showDialog" />
  </section>
</template>

<script setup>
import { ref } from "vue";
import NgebelanjainDialog from "./NgebelanjainDialog.vue";

// Buka/tutup dialog "Coba Fitur"
const showDialog = ref(false);

/* =========================================
   EMPAT LANGKAH PEMESANAN
========================================= */

const steps = [
  {
    number: "01",
    title: "Pilih Produk atau Layanan",
    desc: "Temukan produk atau layanan yang kamu butuhkan melalui aplikasi atau via whatsapp.",
  },
  {
    number: "02",
    title: "Pastikan Alamat Tujuan dan Detail Patokan",
    desc: "Pastikan alamat tujuanmu berada dalam jangkauan layanan Belanjaan Pasar, dengan jarak maksimal 7 km dari Pasar Alfa Indah.",
  },
  {
    number: "03",
    title: "Buat Pesanan dan Lakukan Pembayaran",
    desc: "Lengkapi detail pesanan, periksa harga produk dan biaya pengiriman, kemudian lakukan pembayaran.",
  },
  {
    number: "04",
    title: "Pesanan Diantar",
    desc: "Pesanan disiapkan dan dikirim langsung ke alamat tujuan yang kamu tentukan.",
  },
];
</script>

<style scoped>
/* =========================================
   MOCKUP BOUNCE ANIMATION
========================================= */

/* Gerakan naik dan turun yang lembut */
@keyframes howto-mockup-bounce {
  0%,
  100% {
    transform: translateY(0);
  }

  50% {
    transform: translateY(-12px);
  }
}

/* Mockup belakang / kiri */
.howto-mockup-bounce--back {
  animation: howto-mockup-bounce 4.2s ease-in-out infinite;
}

/* Mockup depan / kanan
   Memiliki jeda agar tidak bergerak bersamaan */
.howto-mockup-bounce--front {
  animation: howto-mockup-bounce 4.8s ease-in-out infinite;
  animation-delay: -1.8s;
}

/* Menghormati pengaturan reduced motion */
@media (prefers-reduced-motion: reduce) {
  .howto-mockup-bounce--back,
  .howto-mockup-bounce--front {
    animation: none;
  }
}
</style>