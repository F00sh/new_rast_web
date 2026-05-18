<script setup lang="ts">
const teamImages = [
  {
    src: "https://images.pexels.com/photos/8867378/pexels-photo-8867378.jpeg?cs=srgb&dl=pexels-kampus-8867378.jpg&fm=jpg",
    alt: "Član tima na hortikulturnim radovima u vrtu",
  },
  {
    src: "https://images.pexels.com/photos/4503261/pexels-photo-4503261.jpeg?cs=srgb&dl=pexels-anete-lusina-4503261.jpg&fm=jpg",
    alt: "Dogovor i planiranje radova u dvorištu",
  },
  {
    src: "https://images.pexels.com/photos/589/garden-green-apple-tree-greenery.jpg?cs=srgb&dl=pexels-pixabay-589.jpg&fm=jpg",
    alt: "Tim na terenu uz uređeni vrt i zelenilo",
  },
]
</script>

<template>
  <section id="o-nama" class="scroll-mt-28 px-4 py-14 sm:scroll-mt-32 sm:px-6 sm:py-18 lg:px-8">
    <div class="mx-auto max-w-6xl border-t pt-12 theme-border">
      <div class="mx-auto max-w-4xl text-center">
        <p class="text-[0.72rem] uppercase tracking-[0.32em] text-[var(--rast-green)]">O nama</p>
        <h2 class="font-heading mt-4 max-w-3xl text-3xl leading-tight theme-text sm:mx-auto sm:text-4xl">
          Profesionalan rad na terenu treba se vidjeti i u prostoru i u načinu na koji je sve organizirano.
        </h2>
        <p class="mx-auto mt-6 max-w-2xl text-sm leading-8 theme-muted sm:text-base">
          Rast hortikultura radi na okućnicama, vrtovima i parcelama koje trebaju jasnu kompoziciju, uredniji izgled i održavanje koje nije opterećenje nakon završetka radova.
        </p>
        <p class="mx-auto mt-4 max-w-2xl text-sm leading-8 theme-muted sm:text-base">
          Pristup počinje realnom procjenom terena, a završava prostorom koji izgleda smirenije, funkcionira bolje i ostavlja profesionalniji dojam.
        </p>
      </div>

      <div class="mx-auto mt-10 grid max-w-5xl gap-4 sm:grid-cols-3">
        <figure
          v-for="image in teamImages"
          :key="image.src"
          class="overflow-hidden border theme-border theme-panel"
        >
          <img
            :src="image.src"
            :alt="image.alt"
            class="h-64 w-full object-cover sm:h-72"
            loading="lazy"
          >
        </figure>
      </div>

      <aside class="mx-auto mt-10 max-w-3xl">
        <div class="border-t pt-8 text-center theme-border">
          <p class="font-heading text-2xl leading-tight text-[var(--accent-soft)]">
            "Dobar vrt nije samo uređen. On je jasno promišljen."
          </p>
          <ul class="mt-8 space-y-5 text-left text-sm leading-7 theme-muted">
            <li class="mx-auto flex max-w-2xl gap-3">
              <span class="mt-2 h-2 w-2 shrink-0 rounded-full bg-[var(--rast-accent)]" />
              <span>Višegodišnje iskustvo u hortikulturi, održavanju i krčenju terena.</span>
            </li>
            <li class="mx-auto flex max-w-2xl gap-3">
              <span class="mt-2 h-2 w-2 shrink-0 rounded-full bg-[var(--rast-accent)]" />
              <span>Moderna oprema i pažljiv odnos prema privatnim i poslovnim okućnicama.</span>
            </li>
            <li class="mx-auto flex max-w-2xl gap-3">
              <span class="mt-2 h-2 w-2 shrink-0 rounded-full bg-[var(--rast-accent)]" />
              <span>Radovi prilagođeni stvarnoj upotrebi prostora, ne samo početnom vizualnom dojmu.</span>
            </li>
          </ul>
        </div>
      </aside>
    </div>
  </section>
</template>
