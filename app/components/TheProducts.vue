
<script setup>
import { ref, onMounted, onBeforeUnmount, watch } from "vue";
import {
  GOOGLE_PLAY_URL,
  isAppAvailable,
} from "~/utils/app-links";

// =========================================
// APP LINK
// =========================================

const appAvailable = Boolean(
  isAppAvailable && GOOGLE_PLAY_URL.trim().length > 0,
);

const googlePlayUrl = GOOGLE_PLAY_URL;

// =========================================
// SHARED CATEGORY NAVIGATION
// =========================================

const categoryNavigation = useState(
  "belanjaan-pasar-category-navigation",
  () => ({
    category: "",
    requestId: 0,
  }),
);

// =========================================
// CATEGORY DATA
// =========================================

const categories = [
  {
    label: "Unggas",
    title: "Ayam &",
    titleAccent: "Bebek Segar.",
    desc: "Pilihan ayam dan bebek segar untuk penuhi kebutuhan masak sehari-hari.",
    images: {
      main: "/images/ayam-merah.png",
      mainAlt: "Ayam merah segar",
      left: "/images/ayam-kampung-jago.png",
      leftAlt: "Ayam kampung jago",
      right: "/images/bebek-peking.png",
      rightAlt: "Bebek peking",
    },
  },
  {
    label: "Partingan",
    title: "Berbagai Jenis",
    titleAccent: "Partingan.",
    desc: "Dada, paha, sayap, dan bagian lain yang sudah dipotong sesuai kebutuhan memasak.",
    images: {
      main: "images/paha-utuh.png",
      mainAlt: "Paha Utuh",
      left: "/images/sayap.png",
      leftAlt: "Sayap",
      right: "/images/fillet-dada.png",
      rightAlt: "fillet dada",
    },
  },
  {
    label: "Daging Sapi",
    title: "Berbagai Jenis",
    titleAccent: "Daging.",
    desc: "Pilihan daging segar berkualitas untuk penuhi kebutuhan lauk bergizi.",
    images: {
      main: "images/daging-has-luar.png",
      mainAlt: "Daging Has Luar",
      left: "/images/tulang-iga-sapi.png",
      leftAlt: "Tulang Iga Sapi",
      right: "/images/daging-has-dalam.png",
      rightAlt: "Daging Has Dalam",
    },
  },
  {
    label: "Bumbu",
    title: "Berbagai Macam",
    titleAccent: "Bumbu Dapur.",
    desc: "Aneka bumbu dapur segar dan kering untuk melengkapi masakan sehari-hari.",
    images: {
      main: "/images/bawang-merah.png",
      mainAlt: "Bawang Merah",
      left: "/images/bawang-putih.png",
      leftAlt: "Bawang Putih",
      right: "/images/bawang-goreng.png",
      rightAlt: "Bawang Goreng",
    },
  },
  {
    label: "Telur Segar",
    title: "Berbagai Jenis",
    titleAccent: "Telur.",
    desc: "Telur ayam dan bebek segar, tersedia dalam berbagai ukuran kemasan.",
    images: {
      main: "/images/telur-ayam-negeri.png",
      mainAlt: "Telur Ayam Negeri",
      left: "/images/telur-ayam-kampung.png",
      leftAlt: "Telur Ayam Kampung",
      right: "/images/telur-puyuh.png",
      rightAlt: "Telur Puyuh",
    },
  },
  {
    label: "Ikan Segar",
    title: "Berbagai Jenis",
    titleAccent: "Ikan.",
    desc: "Aneka ikan laut dan tawar segar pilihan untuk lengkapi menu harian",
    images: {
      main: "/images/ikan-nila.png",
      mainAlt: "Ikan Nila",
      left: "/images/ikan-mas.png",
      leftAlt: "Ikan Mas",
      right: "/images/ikan-lele.png",
      rightAlt: "Ikan Lele",
    },
  },
  {
    label: "Sayuran Segar",
    title: "Berbagai Macam",
    titleAccent: "sayuran.",
    desc: "Beragam pilihan sayuran segar berkualitas untuk temani masakan setiap hari",
    images: {
      main: "/images/sawi-hijau.png",
      mainAlt: "Sawi Hijau",
      left: "/images/kentang.png",
      leftAlt: "Kentang",
      right: "/images/jagung.png",
      rightAlt: "Jagung",
    },
  },
  {
    label: "Sembako",
    title: "Berbagai Macam",
    titleAccent: "Sembako.",
    desc: "Beragam bahan pokok berkualitas untuk lengkapi persediaan dapur setiap hari.",
    images: {
      main: "images/beras-rojolele.png",
      mainAlt: "Beras Rojolele",
      left: "images/minyak-rosebrand.png",
      leftAlt: "Minyak Rosebrand",
      right: "images/indomie.png",
      rightAlt: "Indomie",
    },
  },
  {
    label: "Buah Segar",
    title: "Berbagai Macam",
    titleAccent: "Buah Segar.",
    desc: "Beragam pilihan buah segar berkualitas untuk lengkapi kebutuhan nutrisi.",
    images: {
      main: "/images/pisang.png",
      mainAlt: "Pisang segar",
      left: "/images/jeruk.png",
      leftAlt: "Jeruk segar",
      right: "/images/mangga.png",
      rightAlt: "Mangga segar",
    },
  },
  {
    label: "Jajanan Pasar",
    title: "Berbagai Jenis",
    titleAccent: "Jajanan Pasar.",
    desc: "Aneka jajanan tradisional dengan cita rasa khas.",
    images: {
      main: "/images/bubur-sumsum.png",
      mainAlt: "Bubur sumsum",
      left: "/images/bubur-kacang-ijo.png",
      leftAlt: "Bubur kacang ijo",
      right: "/images/kue-pastel.png",
      rightAlt: "Kue pastel",
    },
  },
  {
    label: "Frozen Food",
    title: "Berbagai Macam",
    titleAccent: "Frozen Food.",
    desc: "Aneka olahan makanan berkualitas dan higienis yang praktis disajikan kapan saja.",
    images: {
      main: "/images/nugget.png",
      mainAlt: "Nugget",
      left: "/images/bakso.png",
      leftAlt: "Bakso",
      right: "/images/sosis.png",
      rightAlt: "Sosis",
    },
  },
];

// =========================================
// SLIDER STATE
// =========================================

const activeSlide = ref(0);

const AUTOPLAY_DELAY = 5000;

let autoplayTimer = null;
let isHovered = false;

// =========================================
// AUTOPLAY
// =========================================

const stopAutoplay = () => {
  if (autoplayTimer !== null) {
    clearInterval(autoplayTimer);
    autoplayTimer = null;
  }
};

const startAutoplay = () => {
  stopAutoplay();

  if (isHovered || categories.length <= 1) return;

  autoplayTimer = setInterval(() => {
    activeSlide.value =
      (activeSlide.value + 1) % categories.length;
  }, AUTOPLAY_DELAY);
};

const pauseAutoplay = () => {
  isHovered = true;
  stopAutoplay();
};

const resumeAutoplay = () => {
  isHovered = false;
  startAutoplay();
};

const restartAutoplay = () => {
  startAutoplay();
};

// =========================================
// MANUAL NAVIGATION
// =========================================

const nextSlide = () => {
  activeSlide.value =
    (activeSlide.value + 1) % categories.length;

  restartAutoplay();
};

const prevSlide = () => {
  activeSlide.value =
    (activeSlide.value - 1 + categories.length) %
    categories.length;

  restartAutoplay();
};

const goToSlide = (index) => {
  if (index < 0 || index >= categories.length) return;

  activeSlide.value = index;

  restartAutoplay();
};

// =========================================
// RECEIVE CATEGORY FROM MARQUEE
// =========================================

watch(
  () => categoryNavigation.value.requestId,
  () => {
    const requestedCategory =
      categoryNavigation.value.category;

    if (!requestedCategory) return;

    const targetIndex = categories.findIndex(
      (category) =>
        category.label.toLowerCase() ===
        requestedCategory.toLowerCase(),
    );

    if (targetIndex === -1) return;

    activeSlide.value = targetIndex;

    restartAutoplay();
  },
);

// =========================================
// MOUSE / TOUCH DRAG SUPPORT
// =========================================

const pointerStartX = ref(0);
const pointerStartY = ref(0);
const isDragging = ref(false);

const SWIPE_THRESHOLD = 45;

const handlePointerDown = (event) => {
  // Hanya menggunakan klik utama pada mouse.
  if (event.pointerType === "mouse" && event.button !== 0) {
    return;
  }

  pointerStartX.value = event.clientX;
  pointerStartY.value = event.clientY;
  isDragging.value = true;

  stopAutoplay();
};

const handlePointerUp = (event) => {
  if (!isDragging.value) return;

  const deltaX = event.clientX - pointerStartX.value;
  const deltaY = event.clientY - pointerStartY.value;

  isDragging.value = false;

  // Prioritaskan scroll vertikal daripada swipe horizontal.
  if (Math.abs(deltaY) > Math.abs(deltaX)) {
    startAutoplay();
    return;
  }

  if (Math.abs(deltaX) < SWIPE_THRESHOLD) {
    startAutoplay();
    return;
  }

  if (deltaX < 0) {
    nextSlide();
  } else {
    prevSlide();
  }
};

const handlePointerCancel = () => {
  isDragging.value = false;
  startAutoplay();
};

// =========================================
// LIFECYCLE
// =========================================

onMounted(() => {
  startAutoplay();
});

onBeforeUnmount(() => {
  stopAutoplay();
});
</script>

<template>
  <section
    id="produk"
    class="relative scroll-mt-24 overflow-hidden bg-[#E6F8ED] px-5 py-20 md:px-10"
  >
    <!-- Dekorasi -->
    <div
      class="pointer-events-none absolute -right-24 top-20 h-[380px] w-[380px] rounded-full bg-[#1faf38]/15 blur-[130px]"
    ></div>

    <div
      class="pointer-events-none absolute -left-16 bottom-0 h-[300px] w-[300px] rounded-full bg-[#a9e6b6]/10 blur-[110px]"
    ></div>

    <div class="relative mx-auto max-w-[1280px]">
      <!-- Header -->
      <div
        v-reveal
        class="mb-12 flex flex-col gap-8 md:flex-row md:items-end md:justify-between"
      >
        <div class="flex flex-col gap-4">
          <!-- Label -->
          <p
            v-reveal
            class="flex items-center gap-4 text-[13px] font-bold uppercase tracking-[3px] text-[#1F6B3A]"
          >
            <span class="h-px w-5 bg-[#A67C3D]"></span>
            Pilihan Produk
          </p>

          <!-- Heading -->
          <h2
            class="max-w-[690px] font-['Plus_Jakarta_Sans'] text-3xl font-extrabold leading-[1.1] tracking-[-1px] text-[#131B2E] md:text-[48px]"
          >
            Temukan beragam pilihan
            <span class="font-semibold italic text-[#1F6B3A]">
              produk segar dan berkualitas
            </span>
          </h2>
        </div>

        <p
          class="rounded-xl border-l-[3px] border-[#1faf38] bg-white/[0.04] py-3 pl-4 text-[14px] text-[#131B2E]/80"
        >
          Harga mengikuti kondisi pasar dan dikonfirmasi langsung dari pedagang.
        </p>
      </div>

      <!-- =====================================
           CATEGORY SLIDER PANEL
      ====================================== -->

      <div
        v-reveal="100"
        class="relative overflow-hidden rounded-[28px] md:rounded-[36px]"
        @mouseenter="pauseAutoplay"
        @mouseleave="resumeAutoplay"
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
        <!-- SLIDER VIEWPORT -->
        <div
          class="overflow-hidden touch-pan-y"
          @pointerdown="handlePointerDown"
          @pointerup="handlePointerUp"
          @pointercancel="handlePointerCancel"
        >
          <!-- SLIDER TRACK -->
          <div
            class="flex w-full items-stretch transition-transform duration-[350ms] ease-in-out will-change-transform"
            :style="{
              transform: `translate3d(-${activeSlide * 100}%, 0, 0)`,
            }"
          >
            <!-- CATEGORY SLIDE -->
            <article
              v-for="(category, index) in categories"
              :key="category.label"
              class="w-full shrink-0"
              :aria-label="`Kategori ${category.label}`"
            >
              <div
                class="relative grid grid-cols-1 items-center gap-10 px-6 pb-10 pt-10 md:px-12 md:pb-14 md:pt-14 lg:grid-cols-[1fr_0.9fr] lg:gap-16"
              >
                <!-- KOLOM TEKS KATEGORI -->
                <div>
                  <p
                    class="flex items-center gap-3 text-xs font-bold uppercase tracking-[2px] text-[#a9e6b6]"
                  >
                    <span class="h-px w-8 bg-[#a9e6b6]/70"></span>

                    Kategori
                    {{ String(index + 1).padStart(2, "0") }}
                    /
                    {{ String(categories.length).padStart(2, "0") }}
                  </p>

                  <h3
                    class="mt-5 max-w-[500px] font-['Plus_Jakarta_Sans'] text-4xl font-extrabold leading-[1.05] tracking-[-1px] text-[#faf9f5] md:text-[56px]"
                  >
                    {{ category.title }}

                    <span class="font-semibold italic text-[#a9e6b6]">
                      {{ category.titleAccent }}
                    </span>
                  </h3>

                  <p
                    class="mt-5 max-w-[440px] text-[17px] leading-relaxed text-[#faf9f5]/75"
                  >
                    {{ category.desc }}
                  </p>

                  <!-- =====================================
                       CTA LIHAT SEMUA PRODUK DI APLIKASI
                  ====================================== -->

                  <div class="mt-8 flex flex-wrap items-center gap-3">
                    <!-- Aplikasi tersedia -->
                    <a
                      v-if="appAvailable"
                      :href="googlePlayUrl"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Lihat semua produk di aplikasi Belanjaan Pasar"
                      class="group inline-flex min-h-12 items-center gap-3 rounded-full border border-[#1faf38]/50 bg-[#1faf38]/20 px-5 py-3 text-[13px] font-bold text-[#a9e6b6] backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-[#a9e6b6] hover:bg-[#1faf38]/35 hover:text-white hover:shadow-[0_8px_20px_-6px_rgba(31,175,56,0.4)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a9e6b6] sm:text-[14px]"
                    >
                      <span>
                        Lihat Semua Produk di Aplikasi
                      </span>

                      <span
                        aria-hidden="true"
                        class="inline-block text-lg leading-none transition-transform duration-300 group-hover:translate-x-1"
                      >
                        →
                      </span>
                    </a>

                    <!-- Aplikasi belum tersedia -->
                    <button
                      v-else
                      type="button"
                      disabled
                      aria-label="Aplikasi Belanjaan Pasar segera hadir"
                      title="Aplikasi Belanjaan Pasar segera hadir"
                      class="inline-flex min-h-12 cursor-not-allowed items-center gap-3 rounded-full border border-[#1faf38]/50 bg-[#1faf38]/20 px-5 py-3 text-[13px] font-bold text-[#a9e6b6] opacity-75 backdrop-blur-md sm:text-[14px]"
                    >
                      <span>
                        Lihat Semua Produk di Aplikasi
                      </span>

                      <span
                        aria-hidden="true"
                        class="inline-block text-lg leading-none"
                      >
                        →
                      </span>
                    </button>
                  </div>
                </div>

                <!-- KOMPOSISI FOTO MELAYANG -->
                <div
                  class="relative mx-auto aspect-[620/540] w-full max-w-[480px] lg:max-w-none"
                >
                  <!-- Ring putus-putus -->
                  <div
                    class="absolute left-[7%] top-0 h-full w-[87%] rounded-full border border-dashed border-white/10"
                  ></div>

                  <!-- FOTO UTAMA -->
                  <img
                    v-if="category.images.main"
                    :src="category.images.main"
                    :alt="category.images.mainAlt"
                    draggable="false"
                    class="pointer-events-none absolute left-[20%] top-[14.8%] w-[61.3%] select-none object-cover"
                  />

                  <!-- FOTO KIRI -->
                  <img
                    v-if="category.images.left"
                    :src="category.images.left"
                    :alt="category.images.leftAlt"
                    draggable="false"
                    class="pointer-events-none absolute left-[-5%] top-[54.6%] w-[38.2%] -rotate-[8deg] select-none object-cover"
                  />

                  <!-- FOTO KANAN -->
                  <img
                    v-if="category.images.right"
                    :src="category.images.right"
                    :alt="category.images.rightAlt"
                    draggable="false"
                    class="pointer-events-none absolute left-[70%] top-[1.5%] w-[35.6%] rotate-[9deg] select-none object-cover"
                  />
                </div>
                <!-- END KOMPOSISI FOTO -->
              </div>
            </article>
            <!-- END CATEGORY SLIDE -->
          </div>
          <!-- END SLIDER TRACK -->
        </div>
        <!-- END VIEWPORT -->

        <!-- SLIDER NAVIGATION + PAGINATION -->
        <div
          class="relative flex items-center justify-center gap-5 border-t border-white/15 bg-[#003d1a]/45 px-4 py-5 backdrop-blur-md md:gap-8 md:px-10"
        >
          <!-- PAGINATION -->
          <div
            class="flex items-center justify-center gap-2"
            aria-label="Navigasi kategori produk"
          >
            <button
              v-for="(category, index) in categories"
              :key="`dot-${category.label}`"
              type="button"
              :aria-label="`Buka kategori ${index + 1}: ${category.label}`"
              :aria-current="
                activeSlide === index ? 'true' : undefined
              "
              class="h-[7px] rounded-full transition-all duration-[350ms] ease-in-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a9e6b6]"
              :class="
                activeSlide === index
                  ? 'w-8 bg-[#a9e6b6]'
                  : 'w-[7px] bg-white/40 hover:bg-white/70'
              "
              @click="goToSlide(index)"
            ></button>
          </div>
        </div>
        <!-- END NAVIGATION -->
      </div>
      <!-- END CATEGORY SLIDER PANEL -->
    </div>
  </section>
</template>
