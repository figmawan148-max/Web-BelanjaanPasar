<script setup lang="ts">
import { computed, onMounted, ref } from "vue";
import QRCode from "qrcode";
import { GOOGLE_PLAY_URL, isAppAvailable } from "~/utils/app-links";

const props = defineProps({
  variant: { type: String, default: "mobile", validator: (v: string) => ["desktop", "mobile"].includes(v) },
});
const qrCode = ref("");
const qrError = ref(false);
const isDesktop = computed(() => props.variant === "desktop");

onMounted(async () => {
  if (!isDesktop.value || !isAppAvailable) return;
  try {
    qrCode.value = await QRCode.toDataURL(GOOGLE_PLAY_URL, {
      errorCorrectionLevel: "H", width: 320, margin: 2,
      color: { dark: "#00250F", light: "#FFFFFF" },
    });
  } catch (error) {
    console.error("QR Code generation failed", error);
    qrError.value = true;
  }
});
</script>

<template>
  <div v-if="isDesktop" class="hidden w-full max-w-[190px] flex-col items-center text-center lg:flex">
    <p class="text-xs font-extrabold uppercase tracking-[1.5px] text-[#A9E6B6]">Aplikasi Belanjaan Pasar</p>
    <div class="mt-4 flex h-[148px] w-[148px] items-center justify-center rounded-2xl bg-white p-2">
      <img v-if="qrCode" :src="qrCode" alt="QR Code untuk membuka aplikasi Belanjaan Pasar di Google Play" class="h-full w-full object-contain" width="132" height="132" />
      <div v-else class="px-2 text-center text-[#31513B]">
        <img src="/icons/icon-playstore.svg" alt="" class="mx-auto h-8 w-8" />
        <p class="mt-2 text-[11px] font-bold">{{ qrError ? "QR belum dapat dibuat" : "Segera hadir di Google Play" }}</p>
      </div>
    </div>
    <p class="mt-3 max-w-[170px] text-[11px] leading-relaxed text-white/65">{{ isAppAvailable ? "Pindai untuk membuka halaman aplikasi." : "QR download akan aktif setelah aplikasi tersedia." }}</p>
    <a v-if="isAppAvailable" :href="GOOGLE_PLAY_URL" target="_blank" rel="noopener noreferrer" class="mt-3 text-xs font-bold text-[#A9E6B6] underline underline-offset-4">Buka Google Play</a>
    <span v-else class="mt-3 rounded-full border border-white/20 px-3 py-1.5 text-[11px] font-bold text-white/70">Segera hadir</span>
  </div>

  <section v-else class="relative overflow-hidden rounded-[26px] border border-[#1F6B3A]/10 bg-[#F4FAF5] p-6 sm:p-8" aria-labelledby="app-download-title">
    <div class="pointer-events-none absolute -right-12 -top-16 h-48 w-48 rounded-full bg-[#A9E6B6]/40 blur-[65px]"></div>
    <div class="relative z-10">
      <p class="text-[10px] font-extrabold uppercase tracking-[1.8px] text-[#1F6B3A]">Aplikasi Belanjaan Pasar</p>
      <h3 id="app-download-title" class="mt-2 max-w-xl text-2xl font-extrabold leading-tight text-[#163B25] sm:text-[28px]">Belanja kebutuhan pasar, lebih praktis dari genggaman.</h3>
      <p class="mt-3 max-w-xl text-sm leading-relaxed text-[#718174]">{{ isAppAvailable ? "Aplikasi sudah tersedia. Unduh melalui Google Play untuk mulai menjelajahi layanan kami." : "Kami sedang menyiapkan aplikasi Belanjaan Pasar. Nantikan kehadirannya di Google Play." }}</p>
      <a v-if="isAppAvailable" :href="GOOGLE_PLAY_URL" target="_blank" rel="noopener noreferrer" class="mt-5 inline-flex h-12 items-center gap-2 rounded-full bg-[#00250F] px-6 text-sm font-extrabold text-white transition hover:-translate-y-0.5 hover:bg-[#1F6B3A]">
        <img src="/icons/icon-playstore.svg" alt="" class="h-5 w-5 brightness-0 invert" /> Download di Google Play
      </a>
      <span v-else class="mt-5 inline-flex h-12 items-center gap-2 rounded-full bg-[#DCEADF] px-6 text-sm font-extrabold text-[#31513B]" aria-label="Aplikasi belum tersedia">Segera hadir di Google Play</span>
    </div>
  </section>
</template>
