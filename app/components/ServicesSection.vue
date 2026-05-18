<script setup lang="ts">
const services = [
  {
    title: "Uređenje okućnica",
    description: "Oblikovanje zelenih zona, raspored sadnje i organizacija prostora tako da rezultat djeluje smireno, uredno i dugoročno održivo.",
  },
  {
    title: "Košnja trave i održavanje",
    description: "Redovna košnja, rubovi i sezonsko održavanje dvorišta s fokusom na uredan ritam, a ne na kratkotrajan efekt.",
  },
  {
    title: "Krčenje terena",
    description: "Čišćenje zapuštenih parcela i priprema terena za jasniji novi početak, bilo da slijedi sadnja, uređenje ili gradnja.",
  },
  {
    title: "Navodnjavanje",
    description: "Sustavi navodnjavanja i prostorna logika vrta koji olakšavaju održavanje i daju stabilniji rezultat kroz sezonu.",
  },
]
</script>

<template>
  <section id="usluge" class="scroll-mt-28 px-4 py-14 sm:scroll-mt-32 sm:px-6 sm:py-18 lg:px-8">
    <div class="mx-auto max-w-6xl">
      <div class="mx-auto max-w-3xl text-center">
          <p class="text-[0.72rem] uppercase tracking-[0.32em] text-[var(--rast-green)]">Usluge</p>
          <h2 class="font-heading mt-4 text-3xl leading-tight theme-text sm:text-4xl">
            Hortikulturni radovi vođeni dojmom prostora, a ne generičkim paketom.
          </h2>
      </div>

        <div class="mx-auto mt-10 max-w-4xl border-t theme-border">
          <article
            v-for="(service, index) in services"
            :key="service.title"
            class="grid gap-3 border-b py-7 text-center theme-border sm:grid-cols-[4rem_minmax(0,1fr)] sm:gap-6 sm:text-left"
          >
            <p class="text-sm text-[var(--rast-accent)]">{{ String(index + 1).padStart(2, '0') }}</p>
            <div>
              <h3 class="font-heading text-[1.9rem] leading-tight theme-text">{{ service.title }}</h3>
              <p class="mt-3 max-w-2xl text-sm leading-7 theme-muted sm:text-base">
                {{ service.description }}
              </p>
            </div>
          </article>
        </div>
    </div>
  </section>
</template>
