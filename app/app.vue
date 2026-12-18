<template>
  <div class="min-h-screen bg-page text-text-primary">
    <TheNavbar />

    <main>
      <TheHero />
      <TheVisitorActivity :delay="100" />
      <TheMarquee />
      <TheProducts />
      <TheFeatures />
      <TheServices />
      <TheHowToOrder />
      <ThePromo />
      <TheAbout />
      <TheFaq />
      <TheContact />
    </main>

    <TheFooter />
  </div>
</template>