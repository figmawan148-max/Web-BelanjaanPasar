
<script setup>
import { GOOGLE_PLAY_URL, isAppAvailable } from "~/utils/app-links";

// =========================================
// APP LINK
// =========================================

const appAvailable = Boolean(
  isAppAvailable && GOOGLE_PLAY_URL.trim().length > 0,
);

const googlePlayUrl = GOOGLE_PLAY_URL;
</script>

<template>
  <section
    class="relative overflow-hidden bg-[#E6FBED] px-6 pt-32 pb-8 md:px-14 md:pt-48 md:pb-10"
  >
    <!-- Dekorasi daun -->
    <img
      src="/images/leaf-decor-overlay.png"
      alt="Dekorasi daun"
      class="pointer-events-none absolute left-1/2 top-1/2 h-auto w-[135%] max-w-none -translate-x-1/2 -translate-y-1/2 object-contain opacity-50 sm:w-[125%] md:w-[115%] lg:w-[105%] xl:w-full"
    />

    <!-- Wordmark transparan -->
    <p
      class="pointer-events-none absolute -right-8 -top-6 select-none whitespace-nowrap font-['Plus_Jakarta_Sans'] text-[260px] font-extrabold italic leading-none text-[#2B1F14]/[0.035] md:text-[340px]"
    >
      Belanjaan Pasar
    </p>

    <!-- Main Container -->
    <div
      class="relative mx-auto grid max-w-[1320px] grid-cols-1 items-center gap-16 lg:grid-cols-[1fr_0.92fr] lg:gap-24"
    >
      <!-- =====================================
           KOLOM KIRI: HERO CONTENT
      ====================================== -->

      <div class="min-w-0">
        <!-- Eyebrow -->
        <p
          v-reveal
          class="flex items-center gap-4 text-[13px] font-bold uppercase tracking-[3px] text-[#1F6B3A]"
        >
          <span class="h-px w-5 bg-[#A67C3D]"></span>
          Belanjaan Pasar &middot; Segera Hadir
          <span class="h-px w-10 bg-[#A67C3D]"></span>
        </p>

        <!-- Heading -->
        <h1
          v-reveal="100"
          class="mt-7 font-['Plus_Jakarta_Sans'] text-[42px] font-semibold leading-[1.08] tracking-[-0.5px] text-[#131B2E] md:text-[68px]"
        >
          Segar Dari Pasar,<br />
          <span class="font-bold italic text-[#1F6B3A]">
            Harga Asli Pasar
          </span>
        </h1>

        <!-- Description -->
        <p
          v-reveal="200"
          class="mt-8 max-w-[480px] text-[19px] leading-relaxed text-[#6B5640]"
        >
          Penuhi kebutuhan dapur harianmu langsung dari pedagang UMKM tanpa
          perlu repot datang ke pasar.
        </p>

        <!-- =====================================
             DOWNLOAD BUTTON + GOOGLE PLAY
        ====================================== -->

        <div v-reveal="300" class="mt-10 flex flex-col items-start gap-4">
          <div class="mt-1 flex flex-wrap items-center gap-8">
            <!-- Aplikasi tersedia -->
            <a
              v-if="appAvailable"
              :href="googlePlayUrl"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Download Aplikasi Belanjaan Pasar di Google Play Store"
              class="group flex items-center gap-3 rounded-full bg-[#1F6B3A] px-8 py-[18px] text-[16px] font-bold text-white shadow-[0_16px_32px_-14px_rgba(31,107,58,0.6)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#164F2B] hover:shadow-[0_18px_36px_-14px_rgba(31,107,58,0.7)]"
            >
              <img
                src="/icons/icon-download.svg"
                alt=""
                class="h-5 w-5 brightness-0 invert"
              />

              Download Aplikasi Sekarang
            </a>

            <!-- Aplikasi belum tersedia -->
            <button
              v-else
              type="button"
              disabled
              aria-label="Aplikasi Belanjaan Pasar segera hadir"
              title="Aplikasi Belanjaan Pasar segera hadir"
              class="flex cursor-not-allowed items-center gap-3 rounded-full bg-[#1F6B3A] px-8 py-[18px] text-[16px] font-bold text-white opacity-75 shadow-[0_16px_32px_-14px_rgba(31,107,58,0.3)]"
            >
              <img
                src="/icons/icon-download.svg"
                alt=""
                class="h-5 w-5 brightness-0 invert"
              />

              Download Aplikasi Sekarang
            </button>

            <!-- Keterangan Google Play Store -->
            <p
              class="text-[16px] font-bold text-[#20160D]"
            >
              {{
                appAvailable
                  ? "Tersedia di Google Play Store"
                  : "Segera Hadir di Google Play Store"
              }}
            </p>
          </div>
        </div>
      </div>

      <!-- =====================================
           KOLOM KANAN: MOCKUP APLIKASI
           ANIMASI BOUNCE BERULANG
      ====================================== -->

      <div
        v-reveal="150"
        class="relative mx-auto aspect-[528/600] w-full max-w-[520px] lg:mx-0"
      >
        <!-- Phone 1: Daftar Ngebelanjain -->
        <div
          class="hero-mockup-bounce hero-mockup-bounce--left absolute left-[-15%] top-[13.2%] flex h-[80%] w-[80%] items-center justify-center"
        >
          <div class="w-[65%] -rotate-6 overflow-hidden rounded-[18px]">
            <img
              src="/images/hero-app-ngebelanjain.png"
              alt="Layar aplikasi Daftar Ngebelanjain"
              class="h-auto w-full"
            />
          </div>
        </div>

        <!-- Phone 2: Beranda -->
        <div
          class="hero-mockup-bounce hero-mockup-bounce--right absolute left-[35%] top-[-1.1%] flex h-[100%] w-[70%] items-center justify-center"
        >
          <div class="w-[85%] rotate-6 overflow-hidden rounded-[20px]">
            <img
              src="/images/hero-app-beranda.png"
              alt="Layar beranda aplikasi"
              class="h-auto w-full"
            />
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<!-- =====================================
     HERO MOCKUP BOUNCE ANIMATION
===================================== -->

<style scoped>
@keyframes hero-mockup-bounce {
  0%,
  100% {
    transform: translateY(0);
  }

  10% {
    transform: translateY(-12px);
  }

  20% {
    transform: translateY(0);
  }

  30% {
    transform: translateY(-6px);
  }

  40% {
    transform: translateY(0);
  }
}

/* Phone 1 */
.hero-mockup-bounce--left {
  animation: hero-mockup-bounce 3.8s ease-in-out infinite;
}

/* Phone 2 */
.hero-mockup-bounce--right {
  animation: hero-mockup-bounce 3.8s ease-in-out infinite;
  animation-delay: -1.4s;
}

/* Reduced Motion */
@media (prefers-reduced-motion: reduce) {
  .hero-mockup-bounce--left,
  .hero-mockup-bounce--right {
    animation: none;
  }
}
</style>
