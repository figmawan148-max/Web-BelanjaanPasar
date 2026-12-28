<template>
  <section
    id="layanan"
    class="relative overflow-hidden bg-[#E6F8ED] px-5 py-20 md:px-10"
  >
    <!-- Dekorasi -->
    <div
      class="pointer-events-none absolute -left-20 top-10 h-[380px] w-[380px] rounded-full bg-[#1faf38]/15 blur-[130px]"
    ></div>
    <div
      class="pointer-events-none absolute right-0 bottom-0 h-[320px] w-[320px] rounded-full bg-[#a9e6b6]/10 blur-[110px]"
    ></div>

    <div class="relative mx-auto max-w-[1280px]">
      <!-- Header -->
      <div
        v-reveal
        class="mb-14 flex flex-col gap-6 md:flex-row md:items-end md:justify-between"
      >
        <div>
          <p
            class="mb-3 flex items-center gap-[10px] text-base font-bold uppercase text-[#00652c]"
          >
            <img src="/icons/vector-line.svg" alt="" class="w-[31px]" />
            Layanan Kami
          </p>
          <h2
            class="max-w-[690px] font-['Plus_Jakarta_Sans'] text-3xl font-extrabold leading-[1.1] text-[#131B2E] md:text-[48px]"
          >
            Layanan
            <span class="font-semibold italic text-[#00652c]">praktis</span>
            untuk <br />
            urusan belanja.
          </h2>
        </div>
        <p class="max-w-[385px] text-base text-[#131B2E]/80">
          Berbagai layanan tambahan untuk membantu kebutuhan belanja pasar Anda.
        </p>
      </div>

      <!-- Grid bento -->
      <div class="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <!-- Layanan 01: Ngebelanjain -->
        <div
          v-reveal
          class="group relative overflow-hidden rounded-[28px] border border-white/10"
        >
          <img
            src="/images/ngebelenjain.png"
            alt="Keranjang anyaman dan aneka sayuran segar di lapak pasar"
            class="aspect-[688/574] w-full bg-[#0e2518] object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div
            class="absolute inset-0 bg-gradient-to-t from-[#061209] via-[#061209]/60 via-45% to-transparent to-80%"
          ></div>
          <span
            class="absolute right-6 top-6 font-['Plus_Jakarta_Sans']"
          ></span>
          <div class="absolute inset-x-0 bottom-0 p-9">
            <h3 class="mt-4 text-3xl font-extrabold text-white md:text-4xl">
              Ngebelanjain
            </h3>
            <p class="mt-3 max-w-[448px] text-base text-white/70">
              Layanan titip belanja untuk bantu penuhi kebutuhan pasar sesuai
              daftar belanja yang kamu kirimkan.
            </p>
          </div>
        </div>

        <!-- Layanan 02: Jasa Kirim -->
        <div
          v-reveal
          class="group relative overflow-hidden rounded-[28px] border border-white/10"
        >
          <img
            src="/images/jasa-kirim.png"
            alt="Keranjang anyaman dan aneka sayuran segar di lapak pasar"
            class="aspect-[688/574] w-full bg-[#0e2518] object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div
            class="absolute inset-0 bg-gradient-to-t from-[#061209] via-[#061209]/60 via-45% to-transparent to-80%"
          ></div>
          <span
            class="absolute right-6 top-6 font-['Plus_Jakarta_Sans']"
          ></span>
          <div class="absolute inset-x-0 bottom-0 p-9">
            <h3 class="mt-4 text-3xl font-extrabold text-white md:text-4xl">
              Jasa Kirim
            </h3>
            <p class="mt-3 max-w-[448px] text-base text-white/70">
              Layanan kirim pesanan langsung diantar ke alamat tujuan tanpa
              perlu repot keluar rumah.
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
