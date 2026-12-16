<template>
  <!-- =====================================
       DESKTOP: GOOGLE PLAY + QR CODE
  ===================================== -->

  <div
    v-if="variant === 'desktop'"
    class="hidden relative mx-0 w-[155px] min-w-0 flex-col items-center text-center lg:flex lg:left-[40px]"
  >
    <!-- Judul -->
    <h3
      class="text-xs font-extrabold uppercase tracking-[1.3px] text-[#A9E6B6]"
    >
      Download Aplikasi
    </h3>

    <!-- Tombol Google Play -->
    <NuxtLink
      to="/app-demo?store=google-play&source=footer"
      aria-label="Buka simulasi Google Play Belanjaan Pasar"
      class="mt-4 inline-flex h-11 w-[155px] shrink-0 items-center justify-center gap-2 rounded-xl bg-white px-3 text-[12px] font-extrabold text-[#00250F] transition duration-200 hover:-translate-y-0.5 hover:bg-[#A9E6B6] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A9E6B6]"
    >
      <img
        src="/icons/icon-playstore.svg"
        alt=""
        aria-hidden="true"
        class="h-[19px] w-[19px] shrink-0 object-contain"
      />

      Google Play
    </NuxtLink>

    <!-- QR Code -->
    <div
      class="mt-3 flex h-[140px] w-[154px] shrink-0 items-center justify-center rounded-xl bg-white p-2"
      :aria-busy="qrLoading"
    >
      <img
        v-if="qrCode"
        :src="qrCode"
        alt="QR Code gabungan untuk membuka aplikasi Belanjaan Pasar"
        class="h-full w-full object-contain"
        width="124"
        height="124"
      />

      <span
        v-else-if="qrLoading"
        class="h-6 w-6 animate-spin rounded-full border-2 border-[#DCEADF] border-t-[#1F6B3A]"
        aria-label="Menyiapkan QR Code"
      ></span>

      <span v-else class="px-2 text-center text-[10px] text-[#718174]">
        QR belum tersedia
      </span>
    </div>

    <!-- Keterangan + panah penunjuk ke QR -->
    <div class="mt-2.5 flex max-w-[155px] items-start gap-2">
      <p class="text-[11px] leading-snug text-white/70">
        Pindai untuk mengakses aplikasi.
      </p>
    </div>

    <!-- Error QR -->
    <p v-if="qrError" class="mt-2 text-[10px] text-red-300">
      QR Code gagal dibuat.
    </p>
  </div>

  <!-- =====================================
       MOBILE: TOMBOL DOWNLOAD SAJA
  ===================================== -->

  <section
    v-else
    class="relative overflow-hidden rounded-[24px] border border-[#1F6B3A]/10 bg-[#F4FAF5] p-5 sm:p-6 lg:hidden"
    aria-labelledby="app-download-title"
  >
    <!-- Dekorasi -->
    <div
      class="pointer-events-none absolute -right-16 -top-20 h-52 w-52 rounded-full bg-[#A9E6B6]/35 blur-[65px]"
    ></div>

    <div class="relative z-10">
      <p
        class="text-[10px] font-extrabold uppercase tracking-[1.8px] text-[#1F6B3A]"
      >
        Akses Aplikasi
      </p>

      <h3
        id="app-download-title"
        class="mt-2 text-[22px] font-extrabold leading-tight tracking-[-0.7px] text-[#163B25] sm:text-[26px]"
      >
        Belanja lebih praktis melalui aplikasi.
      </h3>

      <p
        class="mt-2 max-w-[520px] text-[12px] leading-relaxed text-[#718174] sm:text-[13px]"
      >
        Jelajahi produk dan lanjutkan pemesanan melalui aplikasi Belanjaan
        Pasar.
      </p>

      <!-- Tombol Download -->
      <div class="mt-5 flex flex-wrap gap-2">
        <NuxtLink
          to="/app-demo?store=google-play&source=footer"
          aria-label="Buka simulasi Google Play Belanjaan Pasar"
          class="inline-flex h-11 items-center gap-2 rounded-xl bg-[#00250F] px-4 text-[11px] font-extrabold text-white transition hover:-translate-y-0.5 hover:bg-[#1F6B3A] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1FAF38]"
        >
          <img
            src="/icons/icon-playstore.svg"
            alt=""
            aria-hidden="true"
            class="h-[19px] w-[19px] shrink-0 object-contain"
          />

          Google Play
        </NuxtLink>
      </div>

      <p class="mt-3 text-[10px] leading-relaxed text-[#89968D]">
        Tautan resmi Google Play dan App Store belum tersedia.
      </p>
    </div>
  </section>
</template>

<script setup>
import { onMounted, ref } from "vue";
import QRCode from "qrcode";

// =====================================
// COMPONENT PROPS
// =====================================

const props = defineProps({
  variant: {
    type: String,
    default: "mobile",
    validator: (value) => ["desktop", "mobile"].includes(value),
  },
});

// =====================================
// QR CODE STATE
// =====================================

const qrCode = ref("");
const qrLoading = ref(false);
const qrError = ref(false);

// =====================================
// GENERATE DESKTOP QR CODE
// =====================================

onMounted(async () => {
  if (props.variant !== "desktop") return;

  qrLoading.value = true;
  qrError.value = false;

  try {
    const qrUrl = new URL(
      "/app-demo?source=footer-qr",
      window.location.origin,
    ).toString();

    qrCode.value = await QRCode.toDataURL(qrUrl, {
      errorCorrectionLevel: "M",
      type: "image/png",
      width: 260,
      margin: 2,
      color: {
        dark: "#00250F",
        light: "#FFFFFF",
      },
    });
  } catch (error) {
    console.error("Gagal membuat QR Code unduhan aplikasi:", error);
    qrError.value = true;
  } finally {
    qrLoading.value = false;
  }
});
</script>
