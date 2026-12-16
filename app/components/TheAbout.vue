<script setup lang="ts">
// @ts-expect-error the runtime package is installed, but this project doesn't provide @types/qrcode
import QRCode from "qrcode";

/**
 * "Tentang Kami" — Clean Organic Bento
 * 1. Brand story split-screen (foto autentik + cerita singkat)
 * 2. Bento cards (Harga Asli Pasar, Kesegaran & Halal, 0% Potongan UMKM)
 * 3. Visi sticky + Misi bernomor 01–05
 * 4. App Bridge CTA (Google Play, App Store, QR)
 */

// TODO: ganti dengan foto asli pasar / tim (letakkan di public/images/).
const PHOTO_SRC = "/images/about-pasar.jpg";
const PHOTO_ALT =
  "Suasana belanja di Pasar Alfa Indah bersama pedagang Belanjaan Pasar";
const photoOk = ref(true);

const stats = [
  { value: "5", label: "Pendiri" },
  { value: "Okt 2026", label: "Mulai beroperasi" },
  { value: "7 km", label: "Radius antar" },
];

const bentoCards = [
  {
    id: "harga",
    title: "Harga Asli Pasar",
    body: "Kami menghadirkan produk segar dengan harga asli pasar.",
    icon: "M12 1v22M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6",
  },
  {
    id: "segar",
    title: "Jaminan Kesegaran & Halal",
    body: "Kami mengutamakan kesegaran dan kualitas produk, serta menjaga kehalalan dan kejujuran dalam setiap transaksi.",
    icon: "M20 6 9 17l-5-5",
  },
];

const misiList = [
  "Menjaga kehalalan dan kejujuran dalam setiap produk dan transaksi.",
  "Mengutamakan kesegaran dan kualitas produk serta pelayanan terbaik bagi pelanggan.",
  "Memberikan edukasi produk agar pelanggan lebih memahami produk yang dibeli.",
  "Mendukung digitalisasi UMKM agar pedagang pasar dapat berkembang dan menjangkau pelanggan lebih luas.",
  "Mempermudah belanja pasar melalui layanan pemesanan online yang praktis.",
];

// Tautan resmi toko aplikasi belum tersedia → arahkan ke halaman demo (sama seperti AppDownloadBlock).
const googlePlayHref = "/app-demo?store=google-play&source=about";
const appStoreHref = "/app-demo?store=app-store&source=about";

const qrSrc = ref("");
onMounted(async () => {
  try {
    qrSrc.value = await QRCode.toDataURL(
      `${window.location.origin}/app-demo?source=about-qr`,
      { margin: 1, width: 320, color: { dark: "#00250f", light: "#ffffff" } },
    );
  } catch {
    qrSrc.value = "";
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
      <!-- ============ 1. BRAND STORY SPLIT-SCREEN ============ -->
      <div class="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
        <!-- Foto autentik -->
        <div v-reveal class="lg:col-span-6">
          <div
            class="relative aspect-[4/5] overflow-hidden rounded-[28px] border border-white/10 bg-gradient-to-br from-[#0b4d22] to-[#137A32] shadow-[0_30px_80px_-30px_rgba(0,0,0,0.6)] sm:aspect-[5/4] lg:aspect-[4/5]"
          >
            <img
              v-if="photoOk"
              :src="PHOTO_SRC"
              :alt="PHOTO_ALT"
              loading="lazy"
              class="h-full w-full object-cover"
              @error="photoOk = false"
            />
            <!-- FOTO ABOUT US -->
            <img
              src="/images/about-us.png"
              alt="Suasana Pasar Alfa Indah dan tim Belanjaan Pasar"
              class="h-full w-full object-cover"
            />

            <!-- Gradient overlay -->
            <div
              class="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#00250f]/70 to-transparent"
            />
          </div>
        </div>

        <!-- Cerita singkat -->
        <div class="lg:col-span-6">
          <div v-reveal class="mb-5 flex items-center gap-3">
            <img
              src="/icons/vector-line.svg"
              alt=""
              class="h-[2px] w-10"
              aria-hidden="true"
            />
            <span
              class="font-['Plus_Jakarta_Sans'] text-xs font-bold uppercase tracking-[0.22em] text-[#a9e6b6]"
              >Tentang Kami</span
            >
          </div>

          <h2
            v-reveal="80"
            class="font-['Plus_Jakarta_Sans'] text-[clamp(2rem,4.5vw,3.25rem)] font-extrabold leading-[1.1] text-white"
          >
            Tentang
            <span class="font-semibold italic text-[#ffb040]">Kami</span>
          </h2>

          <div
            v-reveal="160"
            class="mt-6 space-y-4 font-['Nunito'] text-base leading-relaxed text-white/80 md:text-lg"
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
              <strong class="font-bold text-white">Belanjaan Pasar</strong>.
              Bersama
              <strong class="font-bold text-white">lima orang pendiri</strong>
              pada <strong class="font-bold text-white">Oktober 2026</strong>,
              kami menghadirkan layanan untuk bantu penuhi kebutuhan
              sehari-hari. Namun, tujuan kami bukan hanya membuat belanja jadi
              lebih mudah. Kami juga melihat pedagang UMKM punya peluang untuk
              berkembang jika produk dan usaha mereka bisa menjangkau lebih
              banyak pelanggan melalui transaksi online.
            </p>
            <p>
              Melalui Belanjaan Pasar, kami tidak hanya memberikan kemudahan
              bagi pelanggan, tetapi juga membuka peluang yang saling
              menguntungkan bagi pedagang lokal di wilayah pasar. Kami juga
              tidak ada biaya tambahan atau potongan penjualan bagi pihak
              aplikator.
            </p>
          </div>

          <dl v-reveal="240" class="mt-8 grid grid-cols-3 gap-3">
            <div
              v-for="s in stats"
              :key="s.label"
              class="rounded-2xl border border-white/10 bg-white/5 px-4 py-4 backdrop-blur-sm"
            >
              <dt class="order-2 mt-1 text-[12px] font-medium text-[#a9e6b6]">
                {{ s.label }}
              </dt>
              <dd
                class="font-['Plus_Jakarta_Sans'] text-xl font-extrabold text-white md:text-2xl"
              >
                {{ s.value }}
              </dd>
            </div>
          </dl>
        </div>
      </div>

      <!-- ============ 3. VISI STICKY + MISI BERNOMOR ============ -->
      <div class="mt-20 grid gap-8 md:mt-28 lg:grid-cols-12 lg:gap-12">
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
              class="mt-5 font-['Plus_Jakarta_Sans'] text-2xl font-extrabold leading-snug md:text-[2.3rem]"
            >
              Menjadi layanan belanja pasar yang terpercaya dengan menghadirkan
              produk segar,
              <span class="font-semibold italic text-[#137A32]"
                >harga asli pasar</span
              >, dan pengalaman belanja yang lebih mudah.
            </p>
          </div>
        </div>

        <div class="lg:col-span-7">
          <div v-reveal class="mb-5 flex items-center gap-3">
            <img
              src="/icons/vector-line.svg"
              alt=""
              class="h-[2px] w-10"
              aria-hidden="true"
            />
            <span
              class="font-['Plus_Jakarta_Sans'] text-xs font-bold uppercase tracking-[0.22em] text-[#a9e6b6]"
              >Misi Kami</span
            >
          </div>

          <ol class="space-y-3">
            <li
              v-for="(m, i) in misiList"
              :key="i"
              v-reveal="i * 70"
              class="flex items-center gap-4 rounded-[20px] border border-white/10 bg-white/[0.07] px-5 py-4 backdrop-blur-sm transition-colors duration-300 hover:bg-white/[0.12] md:gap-5 md:px-6 md:py-5"
            >
              <span
                class="font-['Plus_Jakarta_Sans'] text-2xl font-extrabold tabular-nums text-[#ffb040] md:text-3xl"
              >
                {{ String(i + 1).padStart(2, "0") }}
              </span>
              <p
                class="font-['Nunito'] text-[15px] leading-relaxed text-white/90 md:text-base"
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
