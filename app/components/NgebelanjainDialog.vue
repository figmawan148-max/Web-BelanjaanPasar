<template>
  <Teleport to="body">
    <Transition name="dlg">
      <div
        v-if="modelValue"
        class="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto p-4"
      >
        <!-- Backdrop -->
        <div
          class="absolute inset-0 bg-[#00250f]/70 backdrop-blur-sm"
          aria-hidden="true"
          @click="close"
        ></div>

        <!-- Card -->
        <div
          ref="dialogEl"
          role="dialog"
          aria-modal="true"
          aria-labelledby="ngb-dialog-title"
          aria-describedby="ngb-dialog-desc"
          class="dlg-card relative my-auto w-full max-w-[420px] overflow-hidden rounded-[28px] bg-white px-6 pb-6 pt-12 text-center shadow-[0_30px_80px_-20px_rgba(0,37,15,0.6)] sm:px-8 sm:pb-8"
        >
          <!-- Glow dekorasi -->
          <div
            class="pointer-events-none absolute inset-x-0 top-0 h-[200px] bg-[radial-gradient(ellipse_at_50%_0%,rgba(31,175,56,0.22),transparent_70%)]"
          ></div>

          <!-- Tombol X -->
          <button
            type="button"
            aria-label="Tutup"
            class="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full text-[#131B2E]/50 transition-colors duration-200 hover:bg-[#E6F8ED] hover:text-[#131B2E] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#1faf38]"
            @click="close"
          >
            <svg
              viewBox="0 0 24 24"
              class="h-[18px] w-[18px]"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              aria-hidden="true"
            >
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>

          <!-- 1. Ikon visual -->
          <div
            class="relative mx-auto flex h-[88px] w-[88px] items-center justify-center"
          >
            <span
              class="absolute -inset-3.5 rounded-[34px] border border-[#1faf38]/20"
            ></span>
            <span
              class="absolute -inset-7 rounded-[44px] border border-[#1faf38]/10"
            ></span>
            <span
              class="relative flex h-full w-full items-center justify-center rounded-[26px] bg-gradient-to-br from-white to-[#E6F8ED] shadow-lg shadow-[#1faf38]/30"
            >
              <img
                src="/icons/logo.svg"
                alt="Logo Belanjaan Pasar"
                class="h-14 w-14 object-contain"
              />
            </span>
          </div>

          <!-- 2. Judul -->
          <h2
            id="ngb-dialog-title"
            class="relative mt-9 font-['Plus_Jakarta_Sans'] text-[26px] font-extrabold leading-tight tracking-[-0.8px] text-[#131B2E]"
          >
            Coba Ngebelanjain di Aplikasi
          </h2>

          <!-- 3. Penjelasan satu kalimat -->
          <p
            id="ngb-dialog-desc"
            class="relative mx-auto mt-3 max-w-[330px] text-[14.5px] leading-[1.7] text-[#131B2E]/65"
          >
            Buka aplikasi Belanjaan Pasar untuk langsung membuat daftar belanja
            dan menitipkan pembelian kebutuhan pasar Anda.
          </p>

          <!-- 6. QR Code (hanya di tampilan desktop) -->
          <div v-if="showQr" class="relative mt-6 flex flex-col items-center">
            <div
              class="rounded-2xl border-2 border-dashed border-[#1faf38]/40 bg-white p-3"
            >
              <img
                v-if="qrSrc"
                :src="qrSrc"
                alt="QR Code untuk membuka fitur Ngebelanjain di aplikasi Belanjaan Pasar"
                class="h-[148px] w-[148px]"
              />
              <div
                v-else
                class="h-[148px] w-[148px] animate-pulse rounded-lg bg-[#E6F8ED]"
              ></div>
            </div>
            <p class="mt-2.5 text-[12px] text-[#131B2E]/55">
              Arahkan kamera HP Anda ke kotak kode ini
            </p>
          </div>

          <!-- 4 & 5. Tombol -->
          <div class="relative mt-6 flex flex-col gap-3">
            <!-- Tombol utama: hanya di tampilan responsive (HP/tablet).
                 Di desktop diganti QR Code. -->
            <button
              v-if="showPrimary"
              ref="primaryEl"
              type="button"
              class="group flex h-14 w-full items-center justify-center gap-2.5 rounded-2xl bg-[#137A32] text-[16px] font-bold text-white shadow-[0_10px_20px_-8px_rgba(0,101,44,0.6)] transition duration-300 hover:-translate-y-0.5 hover:bg-[#00652C] focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[#1faf38]"
              @click="openApp"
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
                  d="M8 3h8a1 1 0 011 1v16a1 1 0 01-1 1H8a1 1 0 01-1-1V4a1 1 0 011-1z"
                />
                <path d="M11 18h2" />
              </svg>
              Buka Aplikasi
              <svg
                viewBox="0 0 24 24"
                class="h-[18px] w-[18px] transition-transform duration-300 group-hover:translate-x-1"
                fill="none"
                stroke="currentColor"
                stroke-width="2.2"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
              >
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </button>

            <button
              ref="secondaryEl"
              type="button"
              class="flex h-14 w-full items-center justify-center rounded-2xl border-2 border-[#131B2E]/15 bg-white text-[16px] font-bold text-[#131B2E] transition-colors duration-200 hover:border-[#137A32] hover:bg-[#E6F8ED] focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[#1faf38]"
              @click="close"
            >
              Tutup &amp; Tetap di Sini
            </button>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup>
import {
  GOOGLE_PLAY_URL,
  isAppAvailable,
} from "~/utils/app-links";

import { computed, nextTick, onBeforeUnmount, ref, watch } from "vue";

const props = defineProps({
  modelValue: { type: Boolean, default: false },
});
const emit = defineEmits(["update:modelValue"]);

/* ---------- DATA DUMMY: ganti dengan link asli ---------- */
// Smart link (satu link yang memilih: buka app / Play Store / App Store).
// Dipakai untuk isi QR Code dan tombol di laptop/PC.
const SMART_LINK = "https://play.google.com/store/apps/details?id=com.brecise.app";
// Deep link langsung ke halaman fitur Ngebelanjain di dalam aplikasi.
const APP_DEEP_LINK = "belanjaanpasar://ngebelanjain";
const PLAY_STORE_URL =
  "https://play.google.com/store/apps/details?id=com.brecise.app";

// Tampilan desktop = mouse (pointer halus) DAN lebar layar >= 768px.
// Desktop: tampil QR Code, tombol "Buka Aplikasi" disembunyikan.
// HP/tablet atau jendela browser yang dipersempit: tombol tampil, tanpa QR.
const DESKTOP_QUERY =
  "(hover: hover) and (pointer: fine) and (min-width: 768px)";

const isDesktop = ref(false);
const qrFailed = ref(false);
const qrSrc = ref("");
const dialogEl = ref(null);
const primaryEl = ref(null);
const secondaryEl = ref(null);

const showQr = computed(() => isDesktop.value && !qrFailed.value);
// Jika QR gagal dibuat di desktop, tombol tetap muncul sebagai cadangan
const showPrimary = computed(() => !isDesktop.value || qrFailed.value);

let lastFocused = null;
let prevOverflow = "";
let mql = null;

function onMediaChange(e) {
  isDesktop.value = e.matches;
  if (e.matches) makeQr();
}

const close = () => emit("update:modelValue", false);

/* ---------- QR Code (npm i qrcode) ---------- */
async function makeQr() {
  if (qrSrc.value) return;
  try {
    const mod = await import("qrcode");
    const QRCode = mod.default ?? mod;
    qrSrc.value = await QRCode.toDataURL(SMART_LINK, {
      width: 400,
      margin: 1,
      errorCorrectionLevel: "M",
      color: { dark: "#00250f", light: "#ffffff" },
    });
  } catch {
    // Jika QR gagal dibuat, sembunyikan blok QR dan tampilkan tombol sebagai cadangan.
    qrFailed.value = true;
  }
}

/* ---------- Buka aplikasi ---------- */
function openApp() {
  // Desktop (hanya terjadi jika QR gagal dibuat): buka smart link di tab baru
  if (isDesktop.value) {
    window.open(SMART_LINK, "_blank", "noopener");
    return;
  }

  // HP: coba buka aplikasi; kalau tidak terbuka, arahkan ke toko aplikasi
  const ua = navigator.userAgent;
  const isIOS =
    /iPad|iPhone|iPod/.test(ua) ||
    (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  const storeUrl = isIOS ? APP_STORE_URL : PLAY_STORE_URL;

  let leftPage = false;
  const onVisibility = () => {
    if (document.hidden) leftPage = true;
  };
  document.addEventListener("visibilitychange", onVisibility);

  window.location.href = APP_DEEP_LINK;

  setTimeout(() => {
    document.removeEventListener("visibilitychange", onVisibility);
    if (!leftPage) window.location.href = storeUrl;
  }, 1500);
}

/* ---------- Keyboard: Esc menutup, Tab tidak keluar dari dialog ---------- */
function onKeydown(e) {
  if (e.key === "Escape") {
    e.preventDefault();
    close();
    return;
  }
  if (e.key !== "Tab" || !dialogEl.value) return;

  const focusable = [
    ...dialogEl.value.querySelectorAll(
      "button, a[href], [tabindex]:not([tabindex='-1'])",
    ),
  ].filter((el) => !el.disabled);
  if (!focusable.length) return;

  const first = focusable[0];
  const last = focusable[focusable.length - 1];
  if (e.shiftKey && document.activeElement === first) {
    e.preventDefault();
    last.focus();
  } else if (!e.shiftKey && document.activeElement === last) {
    e.preventDefault();
    first.focus();
  }
}

function cleanup() {
  document.body.style.overflow = prevOverflow;
  document.removeEventListener("keydown", onKeydown);
  mql?.removeEventListener("change", onMediaChange);
  mql = null;
}

watch(
  () => props.modelValue,
  async (open) => {
    if (open) {
      lastFocused = document.activeElement;
      // Tentukan desktop/responsive, dan ikuti jika jendela diubah ukurannya
      qrFailed.value = false;
      mql?.removeEventListener("change", onMediaChange);
      mql = window.matchMedia(DESKTOP_QUERY);
      isDesktop.value = mql.matches;
      mql.addEventListener("change", onMediaChange);
      prevOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      document.addEventListener("keydown", onKeydown);
      await nextTick();
      // Fokus awal: tombol utama (responsive) atau tombol tutup (desktop)
      (primaryEl.value ?? secondaryEl.value)?.focus();
      if (isDesktop.value) makeQr();
    } else {
      cleanup();
      lastFocused?.focus?.();
    }
  },
);

onBeforeUnmount(cleanup);
</script>

<style scoped>
.dlg-enter-active,
.dlg-leave-active {
  transition: opacity 0.25s ease;
}
.dlg-enter-from,
.dlg-leave-to {
  opacity: 0;
}
.dlg-card {
  transition: transform 0.3s cubic-bezier(0.22, 1, 0.36, 1);
}
.dlg-enter-from .dlg-card,
.dlg-leave-to .dlg-card {
  transform: translateY(16px) scale(0.96);
}
@media (prefers-reduced-motion: reduce) {
  .dlg-enter-active,
  .dlg-leave-active,
  .dlg-card {
    transition: none;
  }
}
</style>
