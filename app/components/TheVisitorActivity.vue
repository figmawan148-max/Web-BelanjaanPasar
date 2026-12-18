<script setup>
import { onMounted, onUnmounted, ref } from "vue";

// =====================================
// VISITOR ACTIVITY
// BELANJAAN PASAR DESIGN SYSTEM
// =====================================

defineProps({
  delay: {
    type: Number,
    default: 0,
  },
});

// =====================================
// DATA STATISTIK
// =====================================

const stats = [
  {
    value: "4",
    label: "Pengunjung Online",
    icon: "users",
  },
  {
    value: "18",
    label: "Pengunjung Hari Ini",
    icon: "calendar",
  },
  {
    value: "208",
    label: "Total Pengunjung",
    icon: "chart",
  },
];

// =====================================
// TANGGAL DAN WAKTU REAL-TIME
// TIMEZONE: ASIA/JAKARTA (WIB)
// =====================================

const currentDate = ref("");
const currentTime = ref("");
const currentTimestamp = ref("");

let clockInterval = null;

// Format hari, tanggal, bulan, dan tahun
const dateFormatter = new Intl.DateTimeFormat("id-ID", {
  weekday: "long",
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "Asia/Jakarta",
});

// Format jam digital
const timeFormatter = new Intl.DateTimeFormat("en-GB", {
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hourCycle: "h23",
  timeZone: "Asia/Jakarta",
});

// Memperbarui tanggal dan waktu
const updateClock = () => {
  const now = new Date();

  currentDate.value = dateFormatter.format(now);

  const parts = timeFormatter.formatToParts(now);

  const hour = parts.find((part) => part.type === "hour")?.value ?? "00";
  const minute = parts.find((part) => part.type === "minute")?.value ?? "00";
  const second = parts.find((part) => part.type === "second")?.value ?? "00";

  // Format digital: 12.06.00 WIB
  currentTime.value = `${hour}.${minute}.${second}`;

  // Timestamp ISO untuk atribut datetime
  currentTimestamp.value = now.toISOString();
};

// =====================================
// LIFECYCLE
// =====================================

onMounted(() => {
  updateClock();

  // Update jam setiap detik
  clockInterval = window.setInterval(updateClock, 1000);
});

// Bersihkan interval ketika komponen dilepas
onUnmounted(() => {
  if (clockInterval !== null) {
    window.clearInterval(clockInterval);
    clockInterval = null;
  }
});
</script>

<template>
  <!-- =====================================
       VISITOR ACTIVITY SECTION
  ===================================== -->

  <section
    aria-label="Aktivitas pengunjung Belanjaan Pasar"
    class="relative bg-[#E6F8ED] px-5 pb-3 pt-2 sm:px-6 md:px-10 md:pb-4 md:pt-3"
  >
    <!-- CONTENT CONTAINER -->
    <div class="mx-auto w-full max-w-[1300px]">
      <!-- =====================================
           FLOATING STATISTICS CARD
      ===================================== -->

      <div
        v-reveal="delay"
        class="va-card relative overflow-hidden rounded-[22px] border border-[#DCEADF]/80 bg-[#FAF9F5] px-4 py-4 shadow-[0_16px_40px_-26px_rgba(0,37,15,0.26)] sm:rounded-[26px] sm:px-6 sm:py-5 lg:px-7 lg:py-[18px]"
      >
        <!-- =====================================
             MAIN GRID
             DATE + TIME | STATISTICS
        ===================================== -->

        <div
          class="grid grid-cols-1 lg:grid-cols-[minmax(210px,1.05fr)_minmax(0,3fr)] lg:items-stretch"
        >
          <!-- =====================================
               LEFT COLUMN
               DATE & DIGITAL CLOCK
          ===================================== -->

          <div
            class="flex min-w-0 flex-row flex-wrap items-center justify-between gap-x-3 gap-y-2 border-b border-[#DCEADF] pb-3 sm:pb-4 lg:min-h-[96px] lg:flex-col lg:items-center lg:justify-center lg:gap-3 lg:border-b-0 lg:border-r lg:pb-0 lg:pr-5"
          >
            <!-- DATE -->
            <time
              :datetime="currentTimestamp || undefined"
              class="whitespace-nowrap font-['Plus_Jakarta_Sans'] text-[11px] font-bold capitalize leading-tight tracking-[-0.2px] text-[#6B5640] sm:text-[13px] lg:text-[14px]"
            >
              {{ currentDate || "Memuat tanggal..." }}
            </time>

            <!-- DIGITAL CLOCK -->
            <time
              :datetime="currentTimestamp || undefined"
              class="whitespace-nowrap font-['Plus_Jakarta_Sans'] text-[13px] font-extrabold leading-tight tracking-[0.3px] text-[#131B2E] tabular-nums sm:text-[15px] lg:text-[17px]"
              aria-label="Waktu saat ini"
            >
              {{ currentTime || "--.--.--" }} WIB
            </time>
          </div>

          <!-- =====================================
               RIGHT COLUMN
               THREE STATISTICS
          ===================================== -->

          <dl
            class="grid grid-cols-3 divide-x divide-[#DCEADF] pt-3 lg:min-h-[96px] lg:pt-0 lg:pl-5"
          >
            <!-- STATISTICS ITEM -->
            <div
              v-for="stat in stats"
              :key="stat.label"
              class="flex min-w-0 flex-col items-center justify-center gap-2 px-1 py-1 text-center sm:px-3 lg:gap-3 lg:px-2 lg:py-0"
            >
              <!-- NUMBER -->
              <div class="flex items-center justify-center gap-2">
                <!-- ONLINE INDICATOR -->
                <span
                  v-if="stat.icon === 'users'"
                  class="relative flex h-[8px] w-[8px] shrink-0"
                  aria-label="Pengunjung online"
                >
                  <span
                    class="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#1FAF38] opacity-40"
                  ></span>

                  <span
                    class="relative inline-flex h-[8px] w-[8px] rounded-full bg-[#1FAF38]"
                  ></span>
                </span>

                <!-- VALUE -->
                <dd
                  class="font-['Plus_Jakarta_Sans'] text-[23px] font-extrabold leading-none tracking-[-1px] text-[#131B2E] tabular-nums sm:text-[27px] lg:text-[30px]"
                >
                  {{ stat.value }}
                </dd>
              </div>

              <!-- LABEL -->
              <dt
                class="max-w-full font-['Plus_Jakarta_Sans'] text-[9px] font-bold leading-tight text-[#1F6B3A] sm:text-[11px] lg:text-[13px] xl:text-[14px]"
              >
                {{ stat.label }}
              </dt>
            </div>
          </dl>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
/* =====================================
   CARD INTERACTION
===================================== */

.va-card {
  transition:
    box-shadow 0.3s ease,
    border-color 0.3s ease;
}

.va-card:hover {
  border-color: #c8e4cf;
  box-shadow: 0 20px 44px -24px rgba(0, 37, 15, 0.3);
}

/* =====================================
   REDUCED MOTION
===================================== */

@media (prefers-reduced-motion: reduce) {
  .va-card {
    transition: none;
  }

  .va-card :deep(.animate-ping) {
    animation: none;
  }
}
</style>