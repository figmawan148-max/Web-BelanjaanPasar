<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from "vue";

// =====================================
// ABOUT US
// BRAND STORY + ANIMATED APP LOGO
// =====================================

const misiList = [
  "Menjaga kehalalan dan kejujuran dalam setiap produk dan transaksi.",
  "Mengutamakan kesegaran dan kualitas produk serta pelayanan terbaik bagi pelanggan.",
  "Memberikan edukasi produk agar pelanggan lebih memahami produk yang dibeli.",
  "Mendukung digitalisasi UMKM agar pedagang pasar dapat berkembang dan menjangkau pelanggan lebih luas.",
  "Mempermudah belanja pasar melalui layanan pemesanan online yang praktis.",
];

// =====================================
// ANIMASI LOGO BELANJAAN PASAR
// =====================================

const CYCLE_MS = 4800;

// Bentuk keranjang dari logo aplikasi.
const CART_PATH =
  "M3.56348 0.0136719C4.40969 -0.0574623 5.42523 0.165554 6.26562 0.313477C12.6045 1.43434 18.9548 2.51397 25.2861 3.67578C26.3723 3.8257 27.0321 4.32252 27.5869 5.31055C28.3251 6.62516 28.8627 8.29264 29.3955 9.71777L32.5547 18.4287C33.5487 21.1015 37.9977 31.9443 38.2383 34.1162C40.0044 50.0611 41.8343 64.5841 57.6963 72.7217C60.2042 74.0079 62.6558 74.8897 65.2256 75.9355C66.5045 76.4565 72.5816 77.6696 73.0322 78.0195C73.1229 78.5242 73.1913 78.4697 73.0449 78.8877C72.3855 79.2334 56.0909 78.8077 53.5645 78.998C52.0376 79.1133 50.5418 79.7106 49.5479 80.918C48.6565 82.0014 48.3952 83.4049 48.543 84.7764C48.7355 86.5623 50.0209 88.2441 51.7354 88.8291C53.6477 89.4804 63.1032 89.1497 65.917 89.1484H104.238L116.048 89.1494C117.833 89.1494 119.78 89.0637 121.541 89.1602C124.83 89.3418 126.116 93.6749 123.862 95.9971C123.352 96.5231 122.703 96.8917 121.992 97.0596C120.848 97.3239 113.742 97.1926 112.019 97.2139L112.107 97.2998C114.054 99.2161 114.697 101.206 114.741 103.86C113.618 114.839 98.6532 114.389 97.7344 103.791C97.5148 101.26 98.7583 99.0376 100.428 97.2266C90.2313 97.0249 79.0766 97.1376 68.8418 97.2178C72.0623 100.826 72.4589 105.626 69.2529 109.2C64.2333 114.796 54.7366 111.272 54.6172 103.687C54.5754 101.021 55.5007 99.0564 57.2744 97.2178C52.9126 97.2253 49.563 97.4629 45.8506 94.7188C39.1073 89.7337 38.5956 80.2292 44.584 74.3486C43.2737 71.0971 42.2709 67.9534 41.0488 64.6855L31.1934 37.9609L24.793 20.707C23.6161 17.6159 22.2178 14.2686 21.1387 11.1885C17.7451 10.6749 14.3444 9.9517 10.9043 9.36328C8.21099 8.90275 4.5979 8.6537 2.0293 7.70508C1.18884 7.23551 0.320836 6.14508 0.134766 5.23438C-0.456702 2.3386 0.932724 0.714154 3.56348 0.0136719ZM62.918 100.15C61.7777 100.189 60.7468 100.842 60.2197 101.857C59.6926 102.873 59.7513 104.095 60.373 105.056C60.9948 106.016 62.083 106.565 63.2217 106.494C64.9488 106.386 66.2704 104.908 66.1875 103.172C66.1045 101.437 64.6476 100.09 62.918 100.15ZM109.413 103.011C109.246 101.276 107.716 100.003 105.987 100.161C104.244 100.319 102.963 101.872 103.131 103.62C103.299 105.369 104.854 106.645 106.596 106.466C108.321 106.288 109.58 104.744 109.413 103.011Z";

// =====================================
// DAUN LOGO
// =====================================

interface LogoLeaf {
  id: string;
  fill: string;
  delay: number;
  origin: string;
  d: string;
}

const leaves: LogoLeaf[] = [
  {
    id: "gelap",
    fill: "#00652C",
    delay: 900,
    origin: "50.34% 65.18%",
    d: "M37.8449 20.4755C43.668 21.0893 54.2304 24.5321 59.5304 27.0472C68.3207 31.2186 75.8932 37.5034 78.9406 47.0859C81.4289 54.9122 80.8087 64.3825 77.2147 71.7749C73.5071 60.1152 68.6746 50.5887 59.9497 41.8921C58.7456 40.8402 57.6525 39.7478 56.4221 38.6949C57.0223 39.6305 57.7479 40.4871 58.3942 41.4035C62.8985 47.7905 66.6801 54.9898 69.1539 62.411C70.4074 66.1711 71.4169 69.9324 72.2825 73.7714C53.9402 70.585 43.8936 58.9591 42.7577 40.3423C42.3089 32.9841 41.2148 27.067 37.8449 20.4755Z",
  },
  {
    id: "a",
    fill: "#88C03A",
    delay: 1100,
    origin: "45.52% 23.21%",
    d: "M47.2321 1.94373C48.5011 2.14413 49.7652 2.37535 51.0231 2.63712C63.5313 5.32792 73.1637 11.6292 69.9666 25.9908C67.2685 21.4794 64.0593 17.0564 59.727 13.9714L57.7439 12.4634C58.2153 13.0689 58.7201 13.6018 59.2325 14.1686C62.4679 17.7473 65.2609 22.3519 66.8873 26.9188C63.035 24.553 55.3384 20.8939 50.8995 19.697C48.4055 13.9554 47.4001 8.1878 47.2321 1.94373Z",
  },
  {
    id: "b",
    fill: "#88C03A",
    delay: 1250,
    origin: "58.62% 40.18%",
    d: "M105.236 0.0246193C105.536 0.00583146 105.409 -0.0383826 105.627 0.134215C105.435 1.05119 104.836 1.99183 104.557 2.88588C103.28 6.98513 103.404 10.9189 103.849 15.1386C104.43 20.6547 104.65 25.7027 102.721 31.0322C99.944 38.7069 92.9445 43.1262 85.8839 46.3515C85.3173 35.7393 87.5448 25.1645 92.3405 15.6898C91.2099 16.8169 89.6962 19.0907 88.7291 20.4667C84.1755 27.926 82.24 34.9507 81.6822 43.6388C80.5728 41.3843 79.2014 38.6107 77.6852 36.6576C76.5459 35.1912 75.1407 33.7415 73.9266 32.2838C73.2844 26.2481 74.825 20.1817 78.2667 15.1908C84.3016 6.41587 95.0946 1.89651 105.236 0.0246193Z",
  },
  {
    id: "c",
    fill: "#88C03A",
    delay: 1400,
    origin: "74.48% 32.14%",
    d: "M133.449 9.43704C137.251 9.21372 141.067 9.33672 144.849 9.80441C138.13 16.4414 138.421 26.1701 132.367 32.9084C131.99 33.3281 131.566 33.6687 131.059 33.919C127.15 35.853 116.021 37.1877 111.456 37.4194C111.886 36.5117 112.592 35.5288 113.148 34.665C116.108 30.068 119.801 25.9973 123.84 22.3265C125.207 21.0628 126.615 20.0533 128.113 18.9639C118.742 22.9159 112.754 29.4518 106.811 37.4241C105.789 18.6505 115.65 10.6742 133.449 9.43704Z",
  },
  {
    id: "d",
    fill: "#88C03A",
    delay: 1550,
    origin: "57.24% 66.07%",
    d: "M138.335 33.0623L138.384 33.1462C138.487 34.6689 137.782 36.9451 137.479 38.4984C134.122 55.7284 123.727 76.0405 104.47 78.5406C97.2766 79.475 88.8371 78.6946 82.2519 75.4731C84.261 74.4248 86.3999 73.6595 88.4166 72.69C91.7697 71.043 95.1889 69.2894 98.416 67.3894C102.56 64.9482 106.732 62.1225 110.491 59.1227C111.649 58.1971 112.774 57.3066 113.964 56.4373C115.208 55.3426 116.973 53.7795 118.129 52.6647C116.051 53.6918 113.957 55.2812 111.865 56.4286C101.825 61.9346 91.6449 67.1451 80.5336 70.2451C80.6322 68.9838 80.8044 67.73 81.0477 66.4888C83.9828 50.84 91.6399 44.0073 107.328 41.5111C109.057 41.2635 110.808 41.1329 112.546 40.962C121.974 40.0349 130.373 38.5086 138.335 33.0623Z",
  },
];

// =====================================
// ANIMATION STATE
// =====================================

const animEl = ref<HTMLDivElement | null>(null);
const playing = ref(false);
const cycle = ref(0);

let observer: IntersectionObserver | null = null;
let timer: ReturnType<typeof setInterval> | null = null;
let reduceMotion = false;

// =====================================
// START ANIMATION
// =====================================

function startAnimation() {
  if (timer !== null) {
    clearInterval(timer);
    timer = null;
  }

  cycle.value += 1;
  playing.value = true;

  // Jika reduced motion aktif, tampilkan logo tanpa animasi berulang.
  if (!reduceMotion) {
    timer = window.setInterval(() => {
      cycle.value += 1;
    }, CYCLE_MS);
  }
}

// =====================================
// STOP ANIMATION
// =====================================

function stopAnimation() {
  if (timer !== null) {
    clearInterval(timer);
    timer = null;
  }

  playing.value = false;
}

// =====================================
// LIFECYCLE
// =====================================

onMounted(() => {
  reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (!animEl.value) return;

  // Fallback jika IntersectionObserver tidak tersedia.
  if (!("IntersectionObserver" in window)) {
    startAnimation();
    return;
  }

  // Animasi berjalan hanya ketika panel terlihat.
  observer = new IntersectionObserver(
    ([entry]) => {
      if (!entry) return;

      if (entry.isIntersecting) {
        startAnimation();
      } else {
        stopAnimation();
      }
    },
    {
      threshold: 0.3,
    },
  );

  observer.observe(animEl.value);
});

// =====================================
// CLEANUP
// =====================================

onBeforeUnmount(() => {
  observer?.disconnect();

  if (timer !== null) {
    clearInterval(timer);
    timer = null;
  }
});
</script>

<template>
  <section
    id="tentang-kami"
    class="relative overflow-hidden py-20 md:py-28"
    style="
      background:
        radial-gradient(
          ellipse at 88% 46%,
          rgba(255, 176, 64, 0.22),
          transparent 55%
        ),
        radial-gradient(
          ellipse at 2% 100%,
          rgba(31, 175, 56, 0.28),
          transparent 50%
        ),
        linear-gradient(135deg, #00250f 0%, #003d1a 55%, #00652c 100%);
    "
  >
    <div class="mx-auto max-w-[1280px] px-5 md:px-10">
      <!-- =====================================
           1. BRAND STORY SPLIT-SCREEN
           KIRI: TEKS
           KANAN: ANIMASI LOGO
      ===================================== -->

      <div class="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
        <!-- =====================================
             KIRI: CERITA SINGKAT
        ===================================== -->

        <div class="lg:col-span-6">
          <!-- Heading -->
          <h2
            v-reveal="80"
            class="font-['Plus_Jakarta_Sans'] text-[clamp(2rem,4.5vw,3.25rem)] font-extrabold leading-[1.1] text-white"
          >
            Tentang
            <span class="font-semibold italic text-[#FFB040]"> Kami </span>
          </h2>

          <!-- Description -->
          <div
            v-reveal="160"
            class="mt-6 space-y-4 text-justify font-['Plus_Jakarta_Sans'] text-base leading-relaxed text-white/80 md:text-lg"
          >
            <p>
              Belanja kebutuhan sudah jadi bagian dari rutinitas sehari-hari.
              Ada kalanya kita menyempatkan waktu ke pasar untuk cari bahan
              masakan, namun hal seperti ini terkadang cukup menyita waktu. Dari
              situ muncul ide sederhana, bagaimana kalau urusan belanja pasar
              bisa dibuat lebih praktis?
            </p>

            <p>
              Ide inilah kemudian melahirkan
              <strong class="font-bold text-white"> Belanjaan Pasar </strong>.
              Bersama
              <strong class="font-bold text-white"> lima orang pendiri </strong>
              pada
              <strong class="font-bold text-white"> Oktober 2026 </strong>, kami
              menghadirkan layanan untuk bantu penuhi kebutuhan sehari-hari.
              Namun, tujuan kami bukan hanya membuat belanja jadi lebih mudah.
              Kami juga melihat pedagang UMKM punya peluang untuk berkembang
              jika produk dan usaha mereka bisa menjangkau lebih banyak
              pelanggan melalui transaksi online.
            </p>

            <p>
              Melalui Belanjaan Pasar, kami tidak hanya memberikan kemudahan
              bagi pelanggan, tetapi juga membuka peluang yang saling
              menguntungkan bagi pedagang lokal di wilayah pasar. Kami juga
              tidak ada biaya tambahan atau potongan penjualan bagi pihak
              aplikator.
            </p>
          </div>
        </div>

        <!-- =====================================
             KANAN: ANIMASI LOGO APLIKASI
        ===================================== -->

        <div v-reveal class="lg:col-span-6">
          <div
            ref="animEl"
            role="img"
            aria-label="Animasi logo Belanjaan Pasar berupa keranjang belanja dan daun segar yang tumbuh"
            class="relative aspect-[4/5] overflow-hidden rounded-[28px] border border-white/10 bg-[#FAF9F5] shadow-[0_30px_80px_-30px_rgba(0,0,0,0.6)] sm:aspect-[5/4] lg:aspect-[4/5]"
          >
            <!-- Background glow -->
            <div
              class="pointer-events-none absolute inset-0"
              style="
                background:
                  radial-gradient(
                    circle at 50% 50%,
                    rgba(169, 230, 182, 0.45),
                    transparent 55%
                  ),
                  linear-gradient(145deg, #faf9f5 0%, #e6f8ed 100%);
              "
            ></div>

            <!-- Decorative circle -->
            <div
              class="pointer-events-none absolute left-1/2 top-1/2 h-[68%] w-[68%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#1F6B3A]/10"
            ></div>

            <!-- Animation stage -->
            <div
              v-if="playing"
              :key="cycle"
              class="about-stage absolute left-1/2 top-1/2 aspect-[145/112] w-[68%] -translate-x-1/2 -translate-y-1/2"
            >
              <!-- Keranjang -->
              <svg
                viewBox="0 0 145 112"
                fill="none"
                aria-hidden="true"
                class="about-cart absolute inset-0 h-full w-full overflow-visible"
              >
                <path :d="CART_PATH" fill="#00652C" />
              </svg>

              <!-- Daun tumbuh satu per satu -->
              <svg
                v-for="leaf in leaves"
                :key="leaf.id"
                viewBox="0 0 145 112"
                fill="none"
                aria-hidden="true"
                class="about-leaf absolute inset-0 h-full w-full overflow-visible"
                :style="{
                  transformOrigin: leaf.origin,
                  animationDelay: leaf.delay + 'ms',
                }"
              >
                <path :d="leaf.d" :fill="leaf.fill" />
              </svg>
            </div>

            <!-- Fallback ketika animasi belum dimulai -->
            <div
              v-else
              class="absolute inset-0 flex items-center justify-center"
            >
              <img
                src="/icons/logo.svg"
                alt=""
                aria-hidden="true"
                class="w-[42%] max-w-[220px] object-contain"
              />
            </div>
          </div>
        </div>
      </div>

      <!-- =====================================
           2. VISI STICKY + MISI BERNOMOR
      ===================================== -->

      <div class="mt-20 grid gap-8 md:mt-28 lg:grid-cols-12 lg:gap-12">
        <!-- VISI -->
        <div class="lg:col-span-5">
          <div
            v-reveal
            class="min-h-[520px] rounded-[28px] bg-[#E6F8ED] p-8 text-[#131B2E] md:p-10 lg:sticky lg:top-28"
          >
            <span
              class="inline-flex items-center rounded-full bg-[#137A32] px-3 py-1 font-['Plus_Jakarta_Sans'] text-[13px] font-bold uppercase tracking-[0.2em] text-white"
            >
              Visi
            </span>

            <p
              class="mt-5 text-left font-['Plus_Jakarta_Sans'] text-2xl font-extrabold leading-snug md:text-[2.3rem]"
            >
              Menjadi layanan belanja pasar yang terpercaya dengan menghadirkan
              produk segar,
              <span class="font-semibold italic text-[#137A32]">
                harga asli pasar
              </span>
              , dan pengalaman belanja yang lebih mudah.
            </p>
          </div>
        </div>

        <!-- MISI -->
        <div class="lg:col-span-7">
          <div v-reveal class="mb-5 flex items-center gap-3">
            <img
              src="/icons/vector-line.svg"
              alt=""
              class="h-[2px] w-10"
              aria-hidden="true"
            />

            <span
              class="font-['Plus_Jakarta_Sans'] text-xs font-bold uppercase tracking-[0.22em] text-[#A9E6B6]"
            >
              Misi Kami
            </span>
          </div>

          <ol class="space-y-3">
            <li
              v-for="(m, i) in misiList"
              :key="i"
              v-reveal="i * 70"
              class="flex items-center gap-4 rounded-[20px] border border-white/10 bg-white/[0.07] px-5 py-4 backdrop-blur-sm transition-colors duration-300 hover:bg-white/[0.12] md:gap-5 md:px-6 md:py-5"
            >
              <span
                class="font-['Plus_Jakarta_Sans'] text-2xl font-extrabold tabular-nums text-[#FFB040] md:text-3xl"
              >
                {{ String(i + 1).padStart(2, "0") }}
              </span>

              <p
                class="font-['Plus_Jakarta_Sans'] text-[15px] leading-relaxed text-white/90 md:text-base"
              >
                {{ m }}
              </p>
            </li>
          </ol>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
/* =====================================
   ANIMASI KERANJANG
===================================== */

.about-cart {
  animation:
    about-cart-slide 850ms cubic-bezier(0.22, 1.2, 0.36, 1) 200ms both,
    about-cart-fade 255ms linear 200ms both;
}

@keyframes about-cart-slide {
  from {
    transform: translateX(-160%);
  }

  to {
    transform: translateX(0);
  }
}

@keyframes about-cart-fade {
  from {
    opacity: 0;
  }

  to {
    opacity: 1;
  }
}

/* =====================================
   ANIMASI DAUN TUMBUH
===================================== */

.about-leaf {
  animation: about-leaf-grow 2000ms linear both;
}

@keyframes about-leaf-grow {
  0% {
    opacity: 0;
    transform: scale(0) rotate(-35deg);
  }

  10% {
    opacity: 1;
    transform: scale(0.439) rotate(-19.6deg);
  }

  20% {
    opacity: 1;
    transform: scale(0.995) rotate(-0.2deg);
  }

  30% {
    opacity: 1;
    transform: scale(1.179) rotate(6.3deg);
  }

  40% {
    opacity: 1;
    transform: scale(1.107) rotate(3.7deg);
  }

  50% {
    opacity: 1;
    transform: scale(1.005) rotate(0.2deg);
  }

  60% {
    opacity: 1;
    transform: scale(0.968) rotate(-1.1deg);
  }

  70% {
    opacity: 1;
    transform: scale(0.98) rotate(-0.7deg);
  }

  80% {
    opacity: 1;
    transform: scale(0.998) rotate(-0.1deg);
  }

  90% {
    opacity: 1;
    transform: scale(1.006) rotate(0.2deg);
  }

  100% {
    opacity: 1;
    transform: scale(1) rotate(0);
  }
}

/* =====================================
   ANIMASI LOOP
===================================== */

.about-stage {
  animation: about-stage-out 320ms cubic-bezier(0.11, 0, 0.5, 0) 3900ms both;
}

@keyframes about-stage-out {
  from {
    opacity: 1;
    transform: translate(-50%, -50%) scale(1);
  }

  to {
    opacity: 0;
    transform: translate(-50%, -50%) scale(1.12);
  }
}

/* =====================================
   REDUCED MOTION
===================================== */

@media (prefers-reduced-motion: reduce) {
  .about-stage,
  .about-cart,
  .about-leaf {
    animation: none;
  }
}
</style>
