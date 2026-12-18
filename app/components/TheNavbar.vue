
<template>
  <header
    :class="[
      'fixed left-0 right-0 z-50 w-full px-4',
      isSmartBannerVisible ? 'top-[25px]' : 'top-4',
    ]"
    @keydown.esc="closeMenu"
  >
    <!-- Main Navbar -->
    <div
      class="mx-auto flex h-[64px] max-w-[1200px] items-center justify-between rounded-full border border-white/60 bg-white/80 px-5 shadow-[0_8px_30px_-10px_rgba(19,27,46,0.15)] backdrop-blur-xl md:px-6"
    >
      <!-- Logo -->
      <a
        href="/"
        class="group flex items-center gap-[8px]"
        aria-label="Belanjaan Pasar, ke awal halaman"
        @click="closeMenu"
      >
        <span
          class="flex h-9 w-9 items-center justify-center transition-transform duration-300 group-hover:scale-110"
        >
          <img src="/icons/logo.svg" alt="" class="h-5 w-6" />
        </span>

        <span class="font-['Plus_Jakarta_Sans'] text-[16px] font-extrabold text-[#131b2e]">
          Belanjaan Pasar
        </span>
      </a>

      <!-- Desktop Navigation -->
      <nav
        class="hidden items-center gap-1 lg:flex"
        aria-label="Navigasi utama"
      >
        <a
          v-for="link in links"
          :key="link.label"
          :href="link.href"
          @click="closeMenu"
          class="group relative rounded-full px-4 py-2 text-[14px] font-semibold text-[#131b2e]/75 transition-colors duration-200 hover:text-[#131b2e]"
        >
          {{ link.label }}

          <span
            class="absolute bottom-1 left-4 right-4 h-[2px] origin-left scale-x-0 rounded-full bg-[#1faf38] transition-transform duration-300 group-hover:scale-x-100"
          ></span>
        </a>
      </nav>

      <!-- Right Action -->
      <div class="flex items-center gap-2">
        <!-- Hamburger Button (Mobile) -->
        <button
          type="button"
          @click="toggleMenu"
          :aria-expanded="isMenuOpen"
          aria-controls="mobile-navigation"
          :aria-label="
            isMenuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'
          "
          class="inline-flex h-10 w-10 items-center justify-center rounded-full text-[#131b2e] transition-colors duration-200 hover:bg-[#E6F8ED] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1faf38] lg:hidden"
        >
          <!-- Hamburger Icon -->
          <svg
            v-if="!isMenuOpen"
            xmlns="http://www.w3.org/2000/svg"
            class="h-6 w-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            stroke-width="2"
            aria-hidden="true"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M4 6h16M4 12h16M4 18h16"
            />
          </svg>

          <!-- Close Icon -->
          <svg
            v-else
            xmlns="http://www.w3.org/2000/svg"
            class="h-6 w-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            stroke-width="2"
            aria-hidden="true"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>

        <!-- =====================================
             DOWNLOAD BUTTON
             GOOGLE PLAY STORE
        ====================================== -->

        <!-- Aplikasi tersedia -->
        <a
          v-if="appAvailable"
          :href="googlePlayUrl"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Download Aplikasi Belanjaan Pasar di Google Play Store"
          class="group flex items-center gap-2 whitespace-nowrap rounded-full bg-gradient-to-r from-[#137a32] to-[#00652c] px-3 py-[10px] text-[13.5px] font-bold text-white shadow-[0_8px_20px_-6px_rgba(19,122,50,0.5)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_10px_25px_-6px_rgba(19,122,50,0.6)] sm:px-5"
          @click="closeMenu"
        >
          <img
            src="/icons/icon-download.svg"
            alt=""
            class="h-[18px] w-[18px] brightness-0 invert"
          />

          <span class="hidden sm:inline">Download Disini</span>
        </a>

        <!-- Aplikasi belum tersedia -->
        <button
          v-else
          type="button"
          disabled
          aria-label="Aplikasi Belanjaan Pasar segera hadir"
          title="Aplikasi Belanjaan Pasar segera hadir"
          class="flex cursor-not-allowed items-center gap-2 whitespace-nowrap rounded-full bg-gradient-to-r from-[#137a32] to-[#00652c] px-3 py-[10px] text-[13.5px] font-bold text-white opacity-75 shadow-[0_8px_20px_-6px_rgba(19,122,50,0.3)] sm:px-5"
        >
          <img
            src="/icons/icon-download.svg"
            alt=""
            class="h-[18px] w-[18px] brightness-0 invert"
          />

          <span class="hidden sm:inline">Aplikasi Segera Hadir</span>
        </button>
      </div>
    </div>

    <!-- Mobile Navigation Dropdown -->
    <Transition
      enter-active-class="transition duration-200 ease-out"
      enter-from-class="-translate-y-2 opacity-0"
      enter-to-class="translate-y-0 opacity-100"
      leave-active-class="transition duration-150 ease-in"
      leave-from-class="translate-y-0 opacity-100"
      leave-to-class="-translate-y-2 opacity-0"
    >
      <nav
        v-if="isMenuOpen"
        id="mobile-navigation"
        aria-label="Navigasi mobile"
        class="mx-auto mt-3 max-w-[1200px] rounded-[24px] border border-white/60 bg-white/95 p-3 shadow-[0_8px_30px_-10px_rgba(19,27,46,0.15)] backdrop-blur-xl lg:hidden"
      >
        <a
          v-for="link in links"
          :key="link.label"
          :href="link.href"
          @click="closeMenu"
          class="flex items-center justify-between rounded-2xl px-4 py-3 text-[14px] font-semibold text-[#131b2e]/75 transition-colors duration-200 hover:bg-[#E6F8ED] hover:text-[#137a32] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1faf38]"
        >
          {{ link.label }}

          <!-- Arrow Icon -->
          <svg
            xmlns="http://www.w3.org/2000/svg"
            class="h-4 w-4 text-[#1faf38]"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            stroke-width="2"
            aria-hidden="true"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M9 5l7 7-7 7"
            />
          </svg>
        </a>
      </nav>
    </Transition>
  </header>
</template>

<script setup>
import { ref } from "vue";

import {
  GOOGLE_PLAY_URL,
  isAppAvailable,
} from "~/utils/app-links";

// =====================================
// GOOGLE PLAY STORE
// =====================================

const appAvailable = isAppAvailable;
const googlePlayUrl = GOOGLE_PLAY_URL;

// =====================================
// SMART APP BANNER STATE
// =====================================

const isSmartBannerVisible = useState(
  "smart-app-banner-visible-v2",
  () => true,
);

// =====================================
// MOBILE NAVIGATION
// =====================================

const isMenuOpen = ref(false);

const toggleMenu = () => {
  isMenuOpen.value = !isMenuOpen.value;
};

const closeMenu = () => {
  isMenuOpen.value = false;
};

// =====================================
// NAVIGATION LINKS
// =====================================

const links = [
  { label: "Produk", href: "/#produk" },
  { label: "Keunggulan", href: "/#keunggulan" },
  { label: "Layanan", href: "/#layanan" },
  { label: "Cara Pesan", href: "/#cara-pesan" },
  { label: "Tentang Kami", href: "/#tentang-kami" },
  { label: "Lokasi & Kontak", href: "/#kontak" },
];
</script>
