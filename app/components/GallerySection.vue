<script setup lang="ts">
const galleryItems = [
  {
    src: "/images/rast-assets/3.png",
    alt: "Detalj novo uredenog travnjaka, grmlja i kamenog ruba uz zid",
    eyebrow: "Sadnja i detalji",
    title: "Precizno formirani rubovi, travnjak i sadnja koja cuva cisti dojam okucnice.",
    description:
      "Primjer zavrsenog detalja nakon uredenja: pravilna sadnja, jasna podjela materijala i jednostavnije odrzavanje kroz sezonu.",
  },
  {
    src: "/images/rast-assets/23.png",
    alt: "Tim na terenu tijekom orezivanja stabla i rada s opremom",
    eyebrow: "Radovi na terenu",
    title: "Izvedba koja ukljucuje organizaciju, opremu i siguran rad na lokaciji.",
    description:
      "Fotografija stvarnog zahvata iz terenskog rada, od pripreme do izvedbe, za okucnice i urbane zelene povrsine.",
  },
]
</script>

<template>
  <section id="galerija" class="scroll-mt-28 px-4 py-14 sm:scroll-mt-32 sm:px-6 sm:py-18 lg:px-8">
    <div class="mx-auto max-w-6xl border-t pt-12 theme-border">
      <div class="mx-auto max-w-3xl text-center">
        <p class="text-[0.72rem] uppercase tracking-[0.32em] text-[var(--rast-green)]">Galerija</p>
        <h2 class="font-heading mt-4 text-3xl leading-tight theme-text sm:text-4xl">
          Radovi na terenu trebaju govoriti sami za sebe.
        </h2>
        <p class="mx-auto mt-5 max-w-2xl text-sm leading-8 theme-muted sm:text-base">
          Umjesto generickih stock primjera, ovdje su slike iz repo paketa koje bolje odgovaraju stvarnom radu, detaljima izvedbe i nacinu na koji Rast pristupa prostoru.
        </p>
      </div>

      <div class="mx-auto mt-10 grid max-w-5xl gap-6 md:grid-cols-2">
        <figure
          v-for="item in galleryItems"
          :key="item.src"
          class="border px-5 py-5 text-left theme-border theme-panel"
        >
          <img
            :src="item.src"
            :alt="item.alt"
            class="h-72 w-full object-cover"
            loading="lazy"
          >
          <figcaption class="mt-4">
            <div class="flex items-center gap-3">
              <span class="h-2 w-2 rounded-full bg-[var(--rast-accent)]" />
              <p class="text-[0.72rem] uppercase tracking-[0.28em] theme-soft">{{ item.eyebrow }}</p>
            </div>
            <h3 class="font-heading mt-4 text-2xl theme-text">
              {{ item.title }}
            </h3>
            <p class="mt-4 text-sm leading-7 theme-muted">
              {{ item.description }}
            </p>
          </figcaption>
        </figure>
      </div>
    </div>
  </section>
</template>
