
export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.vueApp.directive("reveal", {
    mounted(el, binding) {
      if (!import.meta.client) return;

      el.classList.add("reveal");

      const delay = Number(binding.value) || 0;
      el.style.transitionDelay = `${delay}ms`;

      const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      if (
        reduceMotion ||
        !("IntersectionObserver" in window)
      ) {
        el.classList.add("is-visible");
        return;
      }

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              observer.unobserve(entry.target);
            }
          });
        },
        {
          threshold: 0.12,
          rootMargin: "0px 0px -32px 0px",
        }
      );

      observer.observe(el);

      el.__revealObserver = observer;
    },

    unmounted(el) {
      el.__revealObserver?.disconnect();
      delete el.__revealObserver;
    },
  });
});
