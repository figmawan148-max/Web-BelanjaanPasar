
<template>
  <section
    id="kontak"
    class="relative overflow-hidden bg-[#E6F8ED] px-5 py-20 md:px-10"
  >
    <!-- Dekorasi -->
    <div
      class="pointer-events-none absolute -left-24 top-10 h-[380px] w-[380px] rounded-full bg-[#1faf38]/10 blur-[130px]"
    ></div>

    <div
      class="pointer-events-none absolute right-0 bottom-0 h-[320px] w-[320px] rounded-full bg-[#1F6B3A]/[0.08] blur-[110px]"
    ></div>

    <div class="relative mx-auto max-w-[1280px]">

      <!-- =====================================
           HEADER
      ====================================== -->

      <div
        v-reveal
        class="flex flex-col gap-6 md:flex-row md:items-end md:justify-between"
      >
        <div>
          <p
            class="mb-3 flex items-center gap-[10px] text-sm font-bold uppercase tracking-[0.5px] text-[#1F6B3A]"
          >
            <img
              src="/icons/vector-line.svg"
              alt=""
              class="w-[31px]"
            />
            Lokasi &amp; Kontak
          </p>

          <h2
            class="max-w-[600px] font-['Plus_Jakarta_Sans'] text-3xl font-extrabold leading-[1.1] text-[#131B2E] md:text-[48px]"
          >
            Kunjungi toko kami di
            <span class="font-semibold italic text-[#1F6B3A]">
              Pasar Alfa Indah.
            </span>
          </h2>
        </div>

        <!-- Button Hubungi Kami -->
        <a
          :href="waLink"
          target="_blank"
          rel="noopener noreferrer"
          class="group inline-flex h-14 w-fit shrink-0 items-center gap-[10px] rounded-full bg-[#1F6B3A] px-7 text-[15px] font-bold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#164F2B] hover:shadow-[0_14px_30px_-10px_rgba(31,107,58,0.5)]"
        >
          <img
            src="/icons/icon-whatsapp-filled.svg"
            alt=""
            class="h-[18px] w-[18px] brightness-0 invert"
          />

          Hubungi Kami

          <img
            src="/icons/icon-arrow-small.svg"
            alt=""
            class="h-[18px] w-[18px] brightness-0 invert transition-transform duration-300 group-hover:translate-x-1"
          />
        </a>
      </div>

      <!-- =====================================
           BENTO GRID
      ====================================== -->

      <div
        v-reveal="100"
        class="mt-12 grid grid-cols-1 gap-4 lg:grid-cols-3 lg:[grid-template-rows:auto_auto]"
      >

        <!-- =====================================
             GOOGLE MAPS
             2 KOLOM x 2 BARIS
        ====================================== -->

        <div
          class="relative min-h-[460px] overflow-hidden rounded-[28px] border border-[#1F6B3A]/10 bg-white shadow-[0_20px_50px_-20px_rgba(43,31,20,0.15)] lg:col-span-2 lg:row-span-2"
        >

          <!-- Google Maps Interaktif -->
          <iframe
            :src="mapEmbedUrl"
            title="Lokasi toko Belanjaan Pasar di Pasar Alfa Indah"
            class="absolute inset-0 h-full w-full border-0"
            loading="lazy"
            allowfullscreen
            referrerpolicy="strict-origin-when-cross-origin"
          ></iframe>

          <!-- =====================================
               KARTU ALAMAT MENGAMBANG
          ====================================== -->

          <div
            class="absolute inset-x-4 bottom-4 z-10 flex flex-col gap-4 rounded-2xl border border-white bg-white/95 p-6 shadow-[0_20px_45px_-20px_rgba(43,31,20,0.3)] backdrop-blur-md transition-transform duration-300 hover:-translate-y-1 sm:flex-row sm:items-center sm:justify-between"
          >
            <div class="min-w-0">
              <p
                class="text-xs font-bold uppercase tracking-[0.8px] text-[#1F6B3A]"
              >
                Alamat Lengkap
              </p>

              <p class="mt-1 text-[14px] leading-relaxed text-[#131B2E]/80">
                {{ address }}
              </p>
            </div>

            <div class="flex shrink-0 gap-2">

              <!-- Salin Alamat -->
              <button
                type="button"
                class="flex h-11 items-center gap-2 rounded-xl border border-[#131B2E]/15 px-4 text-sm font-bold text-[#131B2E] transition-all duration-300 hover:bg-[#131B2E] hover:text-white"
                @click="copyText(address, 'address')"
              >
                {{ copied === 'address' ? 'Tersalin!' : 'Salin' }}
              </button>

              <!-- Petunjuk Arah -->
              <a
                :href="mapsLink"
                target="_blank"
                rel="noopener noreferrer"
                class="flex h-11 items-center gap-2 rounded-xl bg-[#1F6B3A] px-4 text-sm font-bold text-white transition-all duration-300 hover:bg-[#164F2B]"
              >
                <img
                  src="/icons/icon-navigation.svg"
                  alt=""
                  class="h-4 w-4 brightness-0 invert"
                />

                Arah
              </a>
            </div>
          </div>
        </div>

        <!-- =====================================
             KARTU KONTAK
        ====================================== -->

        <div
          class="rounded-[24px] border border-[#1F6B3A]/10 bg-white/70 p-6 shadow-[0_15px_35px_-20px_rgba(43,31,20,0.15)] backdrop-blur-md"
        >
          <p class="text-sm text-[#131B2E]/60">
            Hubungi toko langsung
          </p>

          <!-- Nomor Toko -->
          <div class="mt-1 flex items-center justify-between gap-3">
            <p class="text-lg font-bold text-[#131B2E] sm:text-xl">
              {{ phoneDisplay }}
            </p>

            <button
              type="button"
              class="flex shrink-0 items-center gap-1 rounded-full border border-[#1F6B3A]/25 px-3 py-[6px] text-xs font-bold text-[#1F6B3A] transition-colors duration-300 hover:bg-[#1F6B3A] hover:text-white"
              @click="copyText(phoneDisplay, 'phone')"
            >
              {{ copied === 'phone' ? 'Tersalin!' : 'Salin' }}
            </button>
          </div>

          <!-- =====================================
               QUICK CONTACT
          ====================================== -->

          <div class="mt-5 grid grid-cols-2 gap-3">

            <!-- WhatsApp -->
            <a
              :href="waLink"
              target="_blank"
              rel="noopener noreferrer"
              class="group flex flex-col items-center gap-2 rounded-xl border border-[#1F6B3A]/10 bg-white py-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#1F6B3A]/30"
            >
              <span
                class="flex h-9 w-9 items-center justify-center rounded-full bg-[#1F6B3A] transition-colors duration-300 group-hover:bg-[#164F2B]"
              >
                <img
                  src="/icons/icon-whatsapp-filled.svg"
                  alt=""
                  class="h-4 w-4 brightness-0 invert"
                />
              </span>

              <span class="text-xs font-bold text-[#131B2E]">
                WhatsApp
              </span>
            </a>

            <!-- Telepon -->
            <a
              :href="telLink"
              class="group flex flex-col items-center gap-2 rounded-xl border border-[#1F6B3A]/10 bg-white py-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#1F6B3A]/30"
            >
              <span
                class="flex h-9 w-9 items-center justify-center rounded-full bg-[#1F6B3A] transition-colors duration-300 group-hover:bg-[#164F2B]"
              >
                <img
                  src="/icons/icon-call.svg"
                  alt=""
                  class="h-4 w-4 brightness-0 invert"
                />
              </span>

              <span class="text-xs font-bold text-[#131B2E]">
                Telepon
              </span>
            </a>
          </div>
        </div>

        <!-- =====================================
             KARTU JAM OPERASIONAL
        ====================================== -->

        <div
          class="rounded-[24px] border border-[#1F6B3A]/10 bg-white/70 p-6 shadow-[0_15px_35px_-20px_rgba(43,31,20,0.15)] backdrop-blur-md"
        >
          <p
            class="text-xs font-bold uppercase tracking-[0.8px] text-[#1F6B3A]"
          >
            Jam Operasional
          </p>

          <p class="mt-2 text-lg font-bold text-[#131B2E]">
            06.00 &ndash; 12.00 WIB
          </p>

          <p class="text-sm text-[#131B2E]/55">
            Setiap hari, termasuk akhir pekan
          </p>

          <div
            class="mt-4 flex items-center gap-2 border-t border-[#1F6B3A]/10 pt-4"
          >
            <span class="h-[6px] w-[6px] rounded-full bg-[#1faf38]"></span>

            <p class="text-xs text-[#131B2E]/55">
              Jakarta Selatan
            </p>
          </div>
        </div>

      </div>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'

// =====================================
// NOMOR KONTAK TOKO
// =====================================

const phoneDisplay = '0889 0118 7261'
const phoneRaw = '088901187261'

// Format nomor internasional untuk WhatsApp
const phoneInternational = `62${phoneRaw.slice(1)}`

// Link WhatsApp
const waLink = `https://wa.me/${phoneInternational}`

// Link Telepon
const telLink = `tel:+${phoneInternational}`

// =====================================
// ALAMAT TOKO
// =====================================

const address =
  'Pasar Alfa Indah, Jl. Palem V, Petukangan Utara, Pesanggrahan, Jakarta Selatan 12660.'

// =====================================
// GOOGLE MAPS
// =====================================

// Link Google Maps untuk tombol petunjuk arah
const mapsLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`

// URL Google Maps untuk ditampilkan di iframe
const mapEmbedUrl = `https://maps.google.com/maps?q=${encodeURIComponent(address)}&t=&z=16&ie=UTF8&iwloc=&output=embed`

// =====================================
// COPY TO CLIPBOARD
// =====================================

const copied = ref(null)

async function copyText(text, field) {
  try {
    await navigator.clipboard.writeText(text)

    copied.value = field

    setTimeout(() => {
      if (copied.value === field) {
        copied.value = null
      }
    }, 2000)
  } catch (error) {
    console.error('Gagal menyalin teks:', error)
  }
}
</script>
