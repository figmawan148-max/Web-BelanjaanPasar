<template>
  <section
    id="keunggulan"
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
    <div
      class="relative mx-auto grid max-w-[1280px] grid-cols-1 items-center gap-12 lg:grid-cols-[minmax(0,0.97fr)_minmax(0,1fr)] lg:gap-x-16 xl:gap-x-[80px]"
    >
      <!-- =====================================
           FOTO PENJUAL PASAR
           ===================================== -->
      <div v-reveal class="relative mx-auto w-full max-w-[580px] lg:mx-0">
        <div
          class="relative aspect-[580/1098] w-full overflow-hidden rounded-[20px] bg-[#003d1a] shadow-[0_2px_4px_rgba(19,27,46,0.05),0_28px_56px_-20px_rgba(19,27,46,0.28)]"
        >
          <!-- Background blur -->
          <img
            src="/images/feature-penjual-pasar.png"
            alt=""
            aria-hidden="true"
            class="pointer-events-none absolute inset-0 h-full w-full scale-110 object-cover opacity-60 blur-[60px]"
          />

          <!-- Main image -->
          <img
            src="/images/feature-penjual-pasar.png"
            alt="Penjual dan pembeli sedang berbelanja sayuran di pasar tradisional"
            class="relative z-10 h-full w-full object-cover object-center"
          />
        </div>
      </div>

      <!-- =====================================
           HEADING + NUMBERED LIST
           ===================================== -->
      <div class="mx-auto flex w-full max-w-[600px] flex-col lg:mx-0">
        <!-- Section Header -->
        <div v-reveal>
          <p
            class="mb-4 flex items-center gap-3 text-xs font-bold uppercase tracking-[1.92px] text-[#A9E6B6]"
          >
            <span class="h-px w-8 bg-[#A9E6B6]/70"></span>
            Keunggulan Kami
          </p>

          <h2
            class="max-w-[480px] font-['Plus_Jakarta_Sans'] text-3xl font-extrabold leading-[1.08] tracking-[-1.4px] text-[#FAF9F5] md:text-[48px]"
          >
            Kenapa belanja di,
            <span class="block font-semibold italic text-[#A9E6B6]">
              belanjaan pasar?
            </span>
          </h2>
        </div>

        <!-- Numbered Advantages List -->
        <div class="mt-8 flex flex-col md:mt-10">
          <div
            v-for="(item, index) in items"
            :key="item.number"
            v-reveal="index * 80"
            class="flex items-center justify-between gap-5 border-t border-white/20 py-6 md:py-7"
            :class="index === items.length - 1 ? 'border-b' : ''"
          >
            <!-- Number Outline -->
            <span
              class="w-[58px] shrink-0 font-['Plus_Jakarta_Sans'] text-[42px] font-extrabold leading-none tracking-[-3px] text-[#00652c] [-webkit-text-stroke:3px_#1FAF38] [paint-order:stroke_fill] md:w-[64px] md:text-[52px]"
              aria-hidden="true"
            >
              {{ item.number }}
            </span>

            <!-- Item Content -->
            <div class="flex min-w-0 flex-1 flex-col">
              <h3
                class="font-['Plus_Jakarta_Sans'] text-base font-extrabold leading-snug tracking-[-0.3px] text-[#FAF9F5] md:text-[20px]"
              >
                {{ item.title }}
              </h3>

              <p
                class="mt-2 text-[13px] leading-[1.65] text-[#FAF9F5]/80 md:text-[14px]"
              >
                {{ item.desc }}
              </p>
            </div>
          </div>
        </div>
        <!-- End Numbered List -->
      </div>
    </div>
  </section>
</template>

<script setup>
const items = [
  {
    number: "01",
    title: "Produk Berkualitas Segar",
    desc: "Setiap produk dipilih dengan cermat agar tetap segar dan berkualitas saat sampai di tanganmu.",
  },
  {
    number: "02",
    title: "Harga Asli dari Pedagang Pasar",
    desc: "Belanja lebih hemat tanpa tawar menawar karena harga sudah pas dan diberi harga terbaik dengan kerja sama bersama pedagang.",
  },
  {
    number: "03",
    title: "Hemat Biaya",
    desc: "Belanja jadi lebih hemat biaya karena tanpa perlu menunggu antrean di setiap pedagang dan tanpa bayar parkir.",
  },
  {
    number: "04",
    title: "Timbangan Pas",
    desc: "Setiap pesanan ditimbang sesuai pesanan, jadi jumlah yang kamu terima sesuai dengan yang dibeli.",
  },
  {
    number: "05",
    title: "Pengantaran Cepat",
    desc: "Pesanan diproses dan segera diantar ke alamat tujuan tanpa perlu repot datang ke pasar.",
  },
];
</script>
