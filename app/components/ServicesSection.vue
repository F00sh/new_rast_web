<script setup lang="ts">
const services = [
  {
    index: "01",
    title: "Uređenje okućnica",
    description: "Oblikovanje zelenih zona, sadnja, raspored materijala i završni izgled prostora oko kuće ili objekta.",
  },
  {
    index: "02",
    title: "Košnja i sezonsko održavanje",
    description: "Redovna košnja, rubovi, čišćenje i ritam održavanja koji zadržava uredan dojam kroz cijelu sezonu.",
  },
  {
    index: "03",
    title: "Krčenje i priprema terena",
    description: "Čišćenje zapuštenih parcela, uklanjanje raslinja i priprema podloge za nove zahvate ili gradnju.",
  },
  {
    index: "04",
    title: "Navodnjavanje i funkcija vrta",
    description: "Planiranje sustava navodnjavanja i organizacija prostora kako bi održavanje bilo jednostavnije i stabilnije.",
  },
]
</script>

<template>
  <section id="usluge" class="section-shell">
    <div class="section-frame">
      <div class="section-intro">
        <div class="max-w-2xl">
          <p class="section-kicker">Usluge</p>
          <h2 class="section-title">Radovi koji prostor čine urednim, jasnim i jednostavnim za održavanje.</h2>
        </div>
        <p class="section-text max-w-xl">
          Svaki zahvat prilagođava se terenu, načinu korištenja prostora i realnoj razini održavanja koju želite kroz godinu.
        </p>
      </div>

      <div class="service-list">
        <article v-for="service in services" :key="service.index" class="service-row">
          <div class="service-index">{{ service.index }}</div>
          <div class="service-copy">
            <h3 class="font-heading text-2xl leading-tight text-white sm:text-[2rem]">{{ service.title }}</h3>
            <p class="mt-3 max-w-xl text-sm leading-7 text-white/66 sm:text-base">{{ service.description }}</p>
          </div>
          <div class="service-tail">
            <span class="service-pulse" />
          </div>
        </article>
      </div>
    </div>
  </section>
</template>
