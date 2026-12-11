<template>
  <section
    aria-label="Kategori produk Belanjaan Pasar"
    class="relative bg-[#E6F8ED] px-4 py-7 sm:px-6 md:px-10 md:py-9"
  >
    <!-- =====================================
         MARQUEE CONTAINER
         ===================================== -->

    <div
      class="group relative mx-auto max-w-[full] overflow-hidden rounded-[24px] bg-[#00250f] py-5 shadow-[0_18px_45px_-20px_rgba(0,37,15,0.25)] md:rounded-[30px] md:py-6"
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
      <!-- Kilau halus di latar -->

      <div
        class="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(169,230,182,0.10),transparent_65%)]"
      ></div>

      <!-- =====================================
           MARQUEE VIEWPORT
           ===================================== -->

      <div class="mq-viewport relative">
        <!-- MARQUEE TRACK -->

        <div
          class="marquee-track flex w-max items-center group-hover:[animation-play-state:paused]"
          :style="{
            animationPlayState: active ? 'paused' : undefined,
          }"
        >
          <!-- Dua baris identik supaya loop mulus -->

          <ul
            v-for="row in 2"
            :key="row"
            class="mq-row flex items-center gap-5 px-5 md:gap-7 md:px-8"
            :class="{ 'mq-dup': row === 2 }"
            :aria-hidden="row === 2"
          >
            <li v-for="(item, i) in items" :key="item.label" class="shrink-0">
              <button
                type="button"
                :tabindex="row === 2 ? -1 : 0"
                :aria-describedby="isActive(row, i) ? 'mq-preview' : undefined"
                class="mq-pill flex items-center gap-3 whitespace-nowrap rounded-full border py-2 pl-2 pr-6 text-lg tracking-[-0.3px] transition-all duration-200 hover:border-white hover:bg-white hover:text-[#00652c] hover:shadow-[0_10px_24px_-10px_rgba(0,37,15,0.55)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:text-xl"
                :class="[
                  i % 2 === 0 ? 'font-extrabold' : 'font-semibold italic',

                  isActive(row, i)
                    ? 'border-white bg-white text-[#00652c] shadow-[0_10px_24px_-10px_rgba(0,37,15,0.55)]'
                    : [
                        'text-[#faf9f5]',
                        i % 2 === 0
                          ? 'border-transparent bg-white/10'
                          : 'border-[#a9e6b6]/30',
                      ],
                ]"
                @pointerdown="lastPointer = $event.pointerType"
                @pointerenter="onEnter($event, item, row, i)"
                @pointerleave="onLeave($event)"
                @focus="onFocus($event, item, row, i)"
                @blur="hide"
                @click="onClick($event, item, row, i)"
              >
                <!-- Mini Thumbnail -->

                <span
                  class="mq-thumb relative flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#E6F8ED] text-[19px] leading-none ring-2 ring-white/40 sm:h-10 sm:w-10 sm:text-[21px]"
                >
                  <span aria-hidden="true">
                    {{ item.emoji }}
                  </span>

                  <img
                    :src="item.image"
                    alt=""
                    loading="lazy"
                    draggable="false"
                    class="absolute inset-0 h-full w-full object-cover"
                    @error="$event.target.style.display = 'none'"
                  />
                </span>

                {{ item.label }}
              </button>
            </li>
          </ul>
        </div>
      </div>
      <!-- END MARQUEE VIEWPORT -->
    </div>
    <!-- END MARQUEE CONTAINER -->

    <!-- =====================================
         HOVER PREVIEW
         TELEPORT KE BODY AGAR TIDAK TERPOTONG
         ===================================== -->

    <Teleport to="body">
      <Transition name="mq-pop">
        <div
          v-if="active"
          id="mq-preview"
          role="tooltip"
          class="mq-preview pointer-events-none fixed z-[120] w-[240px]"
          :style="previewStyle"
        >
          <div
            class="overflow-hidden rounded-2xl bg-white text-left shadow-[0_24px_60px_-18px_rgba(0,37,15,0.55)] ring-1 ring-black/5"
          >
            <!-- Preview Image -->

            <div
              class="relative flex h-[132px] items-center justify-center overflow-hidden bg-gradient-to-br from-[#E6F8ED] to-[#c9efd6]"
            >
              <span class="text-[64px] leading-none" aria-hidden="true">
                {{ active.item.emoji }}
              </span>

              <img
                :key="active.item.image"
                :src="active.item.image"
                alt=""
                class="absolute inset-0 h-full w-full object-cover"
                @error="$event.target.style.display = 'none'"
              />
            </div>

            <!-- Preview Description -->

            <div class="px-4 pb-4 pt-3">
              <p
                class="font-['Plus_Jakarta_Sans'] text-[16px] font-extrabold text-[#131B2E]"
              >
                {{ active.item.label }}
              </p>

              <p class="mt-1 text-[13px] leading-relaxed text-[#131B2E]/65">
                {{ active.item.desc }}
              </p>
            </div>
          </div>

          <!-- Preview Arrow -->

          <span
            v-if="pos.placement === 'top'"
            class="absolute -bottom-1.5 h-3 w-3 -translate-x-1/2 rotate-45 rounded-[2px] bg-white"
            :style="{ left: pos.arrow + 'px' }"
          ></span>
        </div>
      </Transition>
    </Teleport>
  </section>
</template>

<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from "vue";

/* =========================================
   MARQUEE DATA
   ========================================= */

const items = [
  {
    label: "Ngebelanjain",
    emoji: "🛒",
    image: "/images/marquee/ngebelanjain.jpg",
    desc: "Titip daftar belanja, kami yang belanjakan di pasar.",
  },
  {
    label: "Aneka Sayuran",
    emoji: "🥬",
    image: "/images/marquee/sayuran.jpg",
    desc: "Sayuran segar untuk masakan sehari-hari.",
  },
  {
    label: "Sembako",
    emoji: "🌾",
    image: "/images/marquee/sembako.jpg",
    desc: "Beras, minyak, gula, dan kebutuhan pokok lainnya.",
  },
  {
    label: "Aneka Bumbu",
    emoji: "🧄",
    image: "/images/marquee/bumbu.jpg",
    desc: "Bawang, cabai, dan bumbu dapur lengkap.",
  },
  {
    label: "Buah Segar",
    emoji: "🍉",
    image: "/images/marquee/buah.jpg",
    desc: "Aneka buah segar untuk keluarga.",
  },
  {
    label: "Daging Segar",
    emoji: "🥩",
    image: "/images/marquee/daging.jpg",
    desc: "Daging segar untuk berbagai olahan masakan.",
  },
  {
    label: "Ikan Segar",
    emoji: "🐟",
    image: "/images/marquee/ikan.jpg",
    desc: "Ikan segar untuk menu harian.",
  },
  {
    label: "Ayam Segar",
    emoji: "🐔",
    image: "/images/marquee/ayam.jpg",
    desc: "Ayam segar siap diolah.",
  },
  {
    label: "Partingan Ayam",
    emoji: "🍗",
    image: "/images/marquee/partingan-ayam.jpg",
    desc: "Pilihan potongan ayam sesuai kebutuhan masak Anda.",
  },
  {
    label: "Bebek Segar",
    emoji: "🦆",
    image: "/images/marquee/bebek.jpg",
    desc: "Bebek segar untuk hidangan spesial.",
  },
  {
    label: "Jajanan Pasar",
    emoji: "🍡",
    image: "/images/marquee/jajanan-pasar.jpg",
    desc: "Kue dan jajanan tradisional khas pasar.",
  },
  {
    label: "Frozen Food",
    emoji: "❄️",
    image: "/images/marquee/frozen-food.jpg",
    desc: "Makanan beku praktis, tinggal diolah.",
  },
  {
    label: "Kebutuhan Harian",
    emoji: "🧺",
    image: "/images/marquee/kebutuhan-harian.jpg",
    desc: "Perlengkapan dapur dan kebutuhan harian lainnya.",
  },
];

/* =========================================
   HOVER PREVIEW CONFIGURATION
   ========================================= */

const PREVIEW_W = 240;
const EDGE = 12;
const GAP = 14;

const active = ref(null);

const pos = ref({
  left: 0,
  top: 0,
  bottom: 0,
  arrow: PREVIEW_W / 2,
  placement: "top",
});

let hideTimer = null;
let lastPointer = "mouse";

/* =========================================
   ACTIVE ITEM
   ========================================= */

const keyOf = (row, i) => `${row}-${i}`;

const isActive = (row, i) => active.value?.key === keyOf(row, i);

/* =========================================
   PREVIEW POSITION
   ========================================= */

const previewStyle = computed(() => ({
  left: pos.value.left + "px",

  ...(pos.value.placement === "top"
    ? { bottom: pos.value.bottom + "px" }
    : { top: pos.value.top + "px" }),

  "--mq-shift": pos.value.placement === "top" ? "8px" : "-8px",
}));

/* =========================================
   SHOW PREVIEW
   ========================================= */

function show(el, item, row, i) {
  clearTimeout(hideTimer);

  if (!el || !import.meta.client) return;

  const r = el.getBoundingClientRect();

  const cx = r.left + r.width / 2;

  const left = Math.min(
    Math.max(cx - PREVIEW_W / 2, EDGE),
    window.innerWidth - PREVIEW_W - EDGE,
  );

  const arrow = Math.min(Math.max(cx - left, 22), PREVIEW_W - 22);

  // Tampilkan di atas pill.
  // Jika ruang di atas kurang, tampilkan di bawah.

  pos.value =
    r.top > 250
      ? {
          left,
          arrow,
          placement: "top",
          bottom: window.innerHeight - r.top + GAP,
          top: 0,
        }
      : {
          left,
          arrow,
          placement: "bottom",
          top: r.bottom + GAP,
          bottom: 0,
        };

  active.value = {
    item,
    key: keyOf(row, i),
  };
}

/* =========================================
   HIDE PREVIEW
   ========================================= */

function hide() {
  clearTimeout(hideTimer);
  active.value = null;
}

/* =========================================
   DELAYED HIDE
   ========================================= */

function hideSoon() {
  clearTimeout(hideTimer);
  hideTimer = setTimeout(hide, 120);
}

/* =========================================
   POINTER EVENTS
   ========================================= */

function onEnter(e, item, row, i) {
  if (e.pointerType === "mouse") {
    show(e.currentTarget, item, row, i);
  }
}

function onLeave(e) {
  if (e.pointerType === "mouse") {
    hideSoon();
  }
}

/* =========================================
   KEYBOARD FOCUS
   ========================================= */

function onFocus(e, item, row, i) {
  if (e.currentTarget.matches(":focus-visible")) {
    show(e.currentTarget, item, row, i);
  }
}

/* =========================================
   CLICK INTERACTION
   ========================================= */

function onClick(e, item, row, i) {
  // Mouse sudah menggunakan hover.

  if (lastPointer === "mouse") return;

  // Enter / Space sudah menggunakan focus.

  if (e.detail === 0) return;

  if (isActive(row, i)) {
    hide();
  } else {
    show(e.currentTarget, item, row, i);
  }
}

/* =========================================
   CLICK OUTSIDE
   ========================================= */

function onDocPointerDown(e) {
  if (!e.target.closest?.(".mq-pill")) {
    hide();
  }
}

/* =========================================
   ESCAPE KEY
   ========================================= */

function onKey(e) {
  if (e.key === "Escape") {
    hide();
  }
}

/* =========================================
   LIFECYCLE
   ========================================= */

onMounted(() => {
  document.addEventListener("pointerdown", onDocPointerDown);

  document.addEventListener("keydown", onKey);

  window.addEventListener("scroll", hide, { passive: true });

  window.addEventListener("resize", hide);
});

onBeforeUnmount(() => {
  clearTimeout(hideTimer);

  document.removeEventListener("pointerdown", onDocPointerDown);

  document.removeEventListener("keydown", onKey);

  window.removeEventListener("scroll", hide);

  window.removeEventListener("resize", hide);
});
</script>

<style scoped>
/* =========================================
   MARQUEE VIEWPORT
   ========================================= */

.mq-viewport {
  -webkit-mask-image: linear-gradient(
    to right,
    transparent,
    #000 7%,
    #000 93%,
    transparent
  );

  mask-image: linear-gradient(
    to right,
    transparent,
    #000 7%,
    #000 93%,
    transparent
  );
}

/* =========================================
   MARQUEE ANIMATION
   ========================================= */

.marquee-track {
  animation: marquee-scroll 40s linear infinite;
}

@keyframes marquee-scroll {
  from {
    transform: translateX(0);
  }

  to {
    transform: translateX(-50%);
  }
}

/* =========================================
   THUMBNAIL HOVER EFFECT
   ========================================= */

.mq-thumb {
  transition: transform 0.3s cubic-bezier(0.22, 1, 0.36, 1);
}

.mq-pill:hover .mq-thumb,
.mq-pill:focus-visible .mq-thumb {
  transform: scale(1.12) rotate(-4deg);
}

/* =========================================
   HOVER PREVIEW
   ========================================= */

.mq-preview {
  transition: left 0.2s ease;
}

/* Preview Animation */

.mq-pop-enter-active,
.mq-pop-leave-active {
  transition:
    opacity 0.18s ease,
    transform 0.22s cubic-bezier(0.22, 1, 0.36, 1);
}

.mq-pop-enter-from,
.mq-pop-leave-to {
  opacity: 0;
  transform: translateY(var(--mq-shift, 8px)) scale(0.96);
}

/* =========================================
   REDUCED MOTION
   ========================================= */

@media (prefers-reduced-motion: reduce) {
  .marquee-track {
    animation: none;
  }

  .mq-dup {
    display: none;
  }

  .mq-viewport {
    overflow-x: auto;

    -webkit-mask-image: none;
    mask-image: none;
  }

  .mq-thumb,
  .mq-preview,
  .mq-pop-enter-active,
  .mq-pop-leave-active {
    transition: none;
  }
}
</style>
