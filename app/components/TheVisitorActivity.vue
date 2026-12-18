
<script setup>
import { onMounted, onUnmounted, ref } from "vue";

// =====================================
// VISITOR ACTIVITY
// FIGMA DESIGN: NODE 80:2606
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
const timeFormatter = new Intl.DateTimeFormat("id-ID", {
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

  // Format digital mengikuti desain Figma: 12.06.00 WIB
  currentTime.value = `${hour}.${minute}.${second}`;
};

// =====================================
// LIFECYCLE
// =====================================

onMounted(() => {
  updateClock();

  // Update setiap detik
  clockInterval = window.setInterval(updateClock, 1000);
});

// Membersihkan interval
onUnmounted(() => {
  if (clockInterval !== null) {
    clearInterval(clockInterval);
    clockInterval = null;
  }
});
</script>

<template>
  <!-- =====================================
       VISITOR ACTIVITY SECTION
       FIGMA DESIGN
  ===================================== -->

  <section
    aria-label="Aktivitas pengunjung Belanjaan Pasar"
    class="relative bg-[#E6F8ED] px-5 py-5 sm:px-6 md:px-10 md:py-7"
  >
    <div class="mx-auto w-full max-w-[1120px]">

      <!-- =====================================
           MAIN SOCIAL PROOF CARD
      ===================================== -->

      <div
        v-reveal="delay"
        class="va-card relative overflow-hidden rounded-[26px] bg-[#FAF9F5] px-4 py-4 sm:rounded-[28px] sm:px-5 sm:py-5 lg:px-6 lg:py-[18px]"
      >

        <!-- =====================================
             MAIN LAYOUT
             DATE + TIME | STATISTICS
        ===================================== -->

        <div
          class="grid grid-cols-1 lg:grid-cols-[minmax(240px,1.15fr)_minmax(0,3fr)] lg:items-stretch"
        >

          <!-- =====================================
               LEFT COLUMN
               DATE & DIGITAL CLOCK
          ===================================== -->

          <div
            class="flex min-w-0 flex-row flex-wrap items-center justify-between gap-x-3 gap-y-2 border-b border-[#D9D9D4] pb-4 lg:min-h-[112px] lg:flex-col lg:items-center lg:justify-center lg:gap-5 lg:border-b-0 lg:border-r lg:pb-0 lg:pr-5"
          >

            <!-- DATE -->
            <p
              class="whitespace-nowrap font-['Plus_Jakarta_Sans'] text-[12px] font-extrabold leading-tight text-black sm:text-[14px] lg:text-[17px] xl:text-[18px]"
            >
              {{ currentDate || "Memuat tanggal..." }}
            </p>

            <!-- DIGITAL CLOCK -->
            <p
              class="whitespace-nowrap font-['Plus_Jakarta_Sans'] text-[13px] font-extrabold leading-tight tracking-[0.3px] text-black tabular-nums sm:text-[15px] lg:text-[18px]"
              aria-label="Waktu saat ini"
            >
              {{ currentTime || "--.--.--" }} WIB
            </p>
          </div>

          <!-- =====================================
               RIGHT COLUMN
               THREE STATISTICS
          ===================================== -->

          <dl
            class="grid grid-cols-3 divide-x divide-[#D9D9D4] pt-4 lg:pt-0 lg:pl-5"
          >

            <!-- STATISTICS ITEM -->
            <div
              v-for="stat in stats"
              :key="stat.label"
              class="flex min-w-0 flex-col items-center justify-center gap-3 px-1 py-2 text-center sm:px-3 lg:min-h-[112px] lg:gap-5 lg:px-2 lg:py-0"
            >

              <!-- NUMBER -->
              <div class="flex items-center justify-center gap-2">

                <!-- ONLINE INDICATOR -->
                <span
                  v-if="stat.icon === 'users'"
                  class="h-[9px] w-[9px] shrink-0 rounded-full bg-[#00652C] sm:h-[10px] sm:w-[10px]"
                  aria-label="Pengunjung online"
                ></span>

                <dd
                  class="font-['Plus_Jakarta_Sans'] text-[25px] font-extrabold leading-none tracking-[-1px] text-[#131B2E] tabular-nums sm:text-[29px] lg:text-[32px]"
                >
                  {{ stat.value }}
                </dd>
              </div>

              <!-- LABEL -->
              <dt
                class="max-w-full font-['Plus_Jakarta_Sans'] text-[10px] font-extrabold leading-tight text-[#00652C] sm:text-[12px] lg:text-[15px] xl:text-[17px]"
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
.va-card {
  transition:
    background-color 0.3s ease,
    border-radius 0.3s ease;
}

@media (prefers-reduced-motion: reduce) {
  .va-card {
    transition: none;
  }
}
</style>
