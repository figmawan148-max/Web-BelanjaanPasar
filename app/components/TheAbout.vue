<template>
  <section
    id="tentang-kami"
    class="relative overflow-hidden bg-[#00250f] px-5 py-20 md:px-10"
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
    <div
      class="relative mx-auto grid max-w-[1280px] grid-cols-1 items-center gap-16 lg:grid-cols-[0.95fr_1fr]"
    >
      <!-- =====================================
           TEKS ABOUT
           ===================================== -->

      <div>
        <!-- Eyebrow -->
        <p
          v-reveal
          class="mb-3 flex items-center gap-3 text-base font-bold uppercase text-[#a9e6b6]"
        >
          <img src="/icons/vector-line.svg" alt="" class="w-[31px]" />
          Tentang Kami
        </p>

        <!-- Heading -->
        <h2
          v-reveal="100"
          class="max-w-[480px] font-['Plus_Jakarta_Sans'] text-3xl font-extrabold leading-[1.15] text-white md:text-[52px]"
        >
          Kenali
          <span class="font-semibold italic text-[#a9e6b6]">
            Belanjaan Pasar
          </span>
          lebih dekat.
        </h2>

        <!-- Description -->
        <p
          v-reveal="200"
          class="mt-8 max-w-[477px] text-lg font-medium leading-relaxed text-white/80"
        >
          Belanja kebutuhan harian sering menyita waktu. Dari situ lahir
          Belanjaan Pasar, layanan untuk memudahkan belanja pasar sekaligus
          membuka peluang bagi pedagang UMKM untuk menjangkau lebih banyak
          pelanggan, tanpa biaya tambahan atau potongan penjualan.
        </p>

        <!-- CTA Aktif -->
        <div v-reveal="300" class="mt-8 flex flex-wrap items-center gap-4">
          <a
            href="#tentang-kami"
            class="group inline-flex h-12 items-center gap-[10px] rounded-xl bg-[#faf9f5] px-6 text-[15px] font-bold text-[#00652c] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg"
          >
            Pelajari Lebih Lanjut

            <img
              src="/icons/icon-arrow-right-green.svg"
              alt=""
              aria-hidden="true"
              class="h-[18px] w-[18px] object-contain transition-transform duration-300 group-hover:translate-x-1"
            />
          </a>
        </div>
      </div>

      <!-- =====================================
           FOTO COLLAGE
           ===================================== -->

      <div
        v-reveal="150"
        class="relative mx-auto aspect-[651/700] w-full max-w-[560px] overflow-visible lg:pl-8"
      >
        <!-- Foto Utama: Penjual Pasar -->
        <div
          class="absolute right-0 top-0 z-0 h-[100%] w-[100%] overflow-hidden rounded-[20px] border border-white/10 bg-[#003d1a] shadow-[0_20px_50px_-15px_rgba(0,0,0,0.35)]"
        >
          <img
            src="/images/about-penjual-pasar.png"
            alt="Penjual pasar sedang melayani pembeli"
            class="h-full w-full object-cover object-center transition-transform duration-700 hover:scale-105"
          />

          <!-- Gradient Overlay -->
          <div
            class="pointer-events-none absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-[rgba(19,27,46,0.7)] to-transparent"
          ></div>
        </div>

        <!-- Foto Overlay: Suasana Pasar -->
        <div
          class="absolute left-0 top-[70.8%] z-10 aspect-[328/205] w-[50.4%] overflow-hidden rounded-[16px] border-[5px] border-[#003d1a] bg-[#003d1a] shadow-[0_20px_50px_-15px_rgba(0,0,0,0.6)] transition-transform duration-500 hover:-translate-y-1"
        >
          <img
            src="/images/about-suasana-pasar.png"
            alt="Suasana aktivitas jual beli di pasar tradisional"
            class="h-full w-full object-cover"
          />
        </div>
      </div>

      <!-- End Foto Collage -->
    </div>
  </section>
</template>

<script setup>
import { ref } from "vue";

const activeTab = ref("cerita");

const tabs = [
  { id: "cerita", label: "Cerita Kami" },
  { id: "visi-misi", label: "Visi & Misi" },
];

const misiList = [
  "Menjaga kehalalan dan kejujuran dalam setiap produk dan transaksi.",
  "Mengutamakan kesegaran dan kualitas produk serta pelayanan terbaik bagi pelanggan.",
  "Memberikan edukasi produk agar pelanggan lebih memahami produk yang dibeli.",
  "Mendukung digitalisasi UMKM agar pedagang pasar dapat berkembang dan menjangkau pelanggan lebih luas.",
  "Mempermudah belanja pasar melalui layanan pemesanan online yang praktis.",
];
</script>
