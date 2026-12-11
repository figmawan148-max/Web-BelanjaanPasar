<template>
  <section v-if="false" class="bg-[#E6F8ED] px-6 py-24 md:px-14">
    <div class="mx-auto max-w-[1320px]">
      <!-- Header -->
      <div
        v-reveal
        class="flex flex-col gap-6 md:flex-row md:items-end md:justify-between"
      >
        <div>
          <p
            class="flex items-center gap-4 text-[13px] font-bold uppercase tracking-[3px] text-[#1F6B3A]"
          >
            <span class="h-px w-10 bg-[#A67C3D]"></span>
            Cerita Pelanggan
          </p>
          <h2
            class="mt-6 font-['Plus_Jakarta_Sans'] text-[36px] font-semibold leading-[1.15] text-[#20160D] md:text-[48px]"
          >
            Pengalaman pelanggan
            <span class="font-medium italic text-[#1F6B3A]"
              >layak didengar.</span
            >
          </h2>
        </div>
        <p class="max-w-[360px] text-lg leading-relaxed text-[#6B5640]">
          Kami hanya menampilkan ulasan pelanggan yang sudah diverifikasi dan
          mendapat izin untuk dibagikan.
        </p>
      </div>

      <!-- Panel testimoni interaktif -->
      <div
        v-reveal="100"
        class="relative mt-14 overflow-hidden rounded-[28px] bg-white shadow-[0_30px_70px_-30px_rgba(43,31,20,0.25)]"
        @mouseenter="pause"
        @mouseleave="resume"
      >
        <div class="grid grid-cols-1 lg:grid-cols-[1fr_auto]">
          <!-- Kartu testimoni besar (featured) -->
          <div class="relative min-h-[320px] p-9 md:p-14">
            <span
              class="pointer-events-none absolute left-6 top-4 font-['Plus_Jakarta_Sans'] text-[110px] italic leading-none text-[#1F6B3A]/[0.07] md:text-[150px]"
            >
              &rdquo;
            </span>

            <Transition name="testimonial-fade" mode="out-in">
              <div :key="active" class="relative flex h-full flex-col">
                <div class="flex items-center gap-1">
                  <img
                    v-for="n in 5"
                    :key="n"
                    src="/icons/icon-star.svg"
                    alt=""
                    class="h-5 w-5"
                  />
                </div>

                <p
                  class="mt-6 max-w-[620px] font-['Plus_Jakarta_Sans'] text-xl leading-relaxed text-[#2B1F14] md:text-[26px]"
                >
                  {{ testimonials[active].quote }}
                </p>

                <div class="mt-8 flex items-center gap-4">
                  <span
                    class="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border-2 border-[#1F6B3A]/30 font-['Fraunces'] text-2xl italic text-[#1F6B3A]"
                  >
                    {{ testimonials[active].letter }}
                  </span>
                  <div>
                    <p class="text-[16px] font-semibold text-[#20160D]">
                      Pelanggan
                    </p>
                    <p
                      class="text-[13px] uppercase tracking-[0.5px] text-[#A67C3D]"
                    >
                      {{ testimonials[active].badgeLabel }}
                    </p>
                  </div>
                </div>
              </div>
            </Transition>

            <!-- Panah navigasi -->
            <div class="mt-10 flex items-center gap-3 lg:hidden">
              <button
                type="button"
                aria-label="Sebelumnya"
                class="flex h-11 w-11 items-center justify-center rounded-full border border-[#2B1F14]/20 text-[#20160D] transition-colors duration-300 hover:border-[#1F6B3A] hover:bg-[#1F6B3A] hover:text-white"
                @click="goTo(active - 1)"
              >
                <img src="/icons/icon-chevron.svg" alt="" class="h-4 w-4" />
              </button>
              <button
                type="button"
                aria-label="Selanjutnya"
                class="flex h-11 w-11 items-center justify-center rounded-full border border-[#2B1F14]/20 text-[#20160D] transition-colors duration-300 hover:border-[#1F6B3A] hover:bg-[#1F6B3A] hover:text-white"
                @click="goTo(active + 1)"
              >
                <img
                  src="/icons/icon-chevron.svg"
                  alt=""
                  class="h-4 w-4 rotate-180"
                />
              </button>
            </div>
          </div>

          <!-- Selector avatar vertikal (desktop) -->
          <div
            class="hidden w-[260px] flex-col border-l border-[#2B1F14]/10 bg-[#FBF4E8]/60 lg:flex"
          >
            <button
              v-for="(t, index) in testimonials"
              :key="t.letter"
              type="button"
              class="group relative flex items-center gap-4 border-b border-[#2B1F14]/10 px-6 py-5 text-left transition-colors duration-300 last:border-b-0"
              :class="index === active ? 'bg-white' : 'hover:bg-white/60'"
              @click="goTo(index)"
            >
              <span
                class="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 font-['Fraunces'] text-lg italic transition-colors duration-300"
                :class="
                  index === active
                    ? 'border-[#1F6B3A] text-[#1F6B3A]'
                    : 'border-[#2B1F14]/15 text-[#2B1F14]/40'
                "
              >
                {{ t.letter }}
              </span>
              <span class="flex flex-col">
                <span
                  class="text-[14px] font-semibold"
                  :class="
                    index === active ? 'text-[#20160D]' : 'text-[#2B1F14]/50'
                  "
                  >Pelanggan</span
                >
                <span
                  class="text-[11.5px] uppercase tracking-[0.5px]"
                  :class="
                    index === active ? 'text-[#A67C3D]' : 'text-[#2B1F14]/35'
                  "
                  >{{ t.badgeLabel }}</span
                >
              </span>

              <!-- Progress bar auto-advance -->
              <span
                v-if="index === active"
                class="absolute bottom-0 left-0 h-[3px] w-full bg-[#2B1F14]/5"
              >
                <span
                  :key="active"
                  class="progress-fill block h-full bg-[#1F6B3A]"
                ></span>
              </span>
            </button>
          </div>
        </div>
      </div>

      <!-- Selector avatar horizontal (mobile) + panah desktop -->
      <div class="mt-8 flex items-center justify-center gap-6">
        <div class="flex items-center gap-3 lg:hidden">
          <button
            v-for="(t, index) in testimonials"
            :key="t.letter"
            type="button"
            class="relative flex h-10 w-10 items-center justify-center overflow-hidden rounded-full border-2 font-['Fraunces'] text-sm italic transition-all duration-300"
            :class="
              index === active
                ? 'scale-110 border-[#1F6B3A] text-[#1F6B3A]'
                : 'border-[#2B1F14]/15 text-[#2B1F14]/40'
            "
            @click="goTo(index)"
          >
            {{ t.letter }}
          </button>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from "vue";

const testimonials = [
  {
    letter: "A",
    badgeLabel: "Pelanggan VIP",
    quote:
      "Tambahkan pengalaman pelanggan yang sudah diverifikasi dan disetujui untuk dipublikasikan.",
  },
  {
    letter: "B",
    badgeLabel: "Verified Purchase",
    quote:
      "Tambahkan pengalaman pelanggan yang sudah diverifikasi dan disetujui untuk dipublikasikan.",
  },
  {
    letter: "C",
    badgeLabel: "Mitra Kuliner Bisnis",
    quote:
      "Tambahkan pengalaman pelanggan yang sudah diverifikasi dan disetujui untuk dipublikasikan.",
  },
  {
    letter: "D",
    badgeLabel: "Pelanggan Setia",
    quote:
      "Tambahkan pengalaman pelanggan yang sudah diverifikasi dan disetujui untuk dipublikasikan.",
  },
];

const active = ref(0);
const AUTO_MS = 6000;
let timer = null;

function next() {
  active.value = (active.value + 1) % testimonials.length;
}

function goTo(index) {
  active.value = (index + testimonials.length) % testimonials.length;
  restart();
}

function start() {
  timer = setInterval(next, AUTO_MS);
}
function stop() {
  clearInterval(timer);
}
function restart() {
  stop();
  start();
}
function pause() {
  stop();
}
function resume() {
  start();
}

onMounted(start);
onUnmounted(stop);
</script>

<style scoped>
.testimonial-fade-enter-active,
.testimonial-fade-leave-active {
  transition:
    opacity 0.4s ease,
    transform 0.4s ease;
}
.testimonial-fade-enter-from {
  opacity: 0;
  transform: translateY(10px);
}
.testimonial-fade-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}

.progress-fill {
  animation: progress-grow 6s linear forwards;
}
@keyframes progress-grow {
  from {
    width: 0%;
  }
  to {
    width: 100%;
  }
}
</style>
