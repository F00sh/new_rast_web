<script setup lang="ts">
const teamImages = [
  {
    src: "/images/rast-assets/7.jpg",
    alt: "Fotografija izvedenog hortikulturnog projekta iz privatne okućnice",
  },
  {
    src: "/images/rast-assets/23.jpg",
    alt: "Tim Rast hortikulture na terenu tijekom izvedbe radova",
  },
  {
    src: "/images/rast-assets/17.jpg",
    alt: "Uređena kamena okućnica s dekorativnim zelenilom",
  },
]
</script>

<template>
  <section id="o-nama" class="scroll-mt-28 px-4 py-14 sm:scroll-mt-32 sm:px-6 sm:py-18 lg:px-8">
    <div class="mx-auto max-w-6xl border-t pt-12 theme-border">
      <div class="mx-auto max-w-4xl text-center">
        <p class="text-[0.72rem] uppercase tracking-[0.32em] text-[var(--rast-green)]">O nama</p>
        <h2 class="font-heading mt-4 max-w-3xl text-3xl leading-tight theme-text sm:mx-auto sm:text-4xl">
          Iza dobro uređenog vrta stoje dobra procjena, kvalitetna izvedba i red na terenu.
        </h2>
        <p class="mx-auto mt-6 max-w-2xl text-sm leading-8 theme-muted sm:text-base">
          Rast hortikultura radi na okućnicama, vrtovima i parcelama koje trebaju jasnu strukturu, zdrav travnjak, promišljenu sadnju i održavanje prilagođeno stvarnim uvjetima na lokaciji.
        </p>
        <p class="mx-auto mt-4 max-w-2xl text-sm leading-8 theme-muted sm:text-base">
          Svaki zahvat počinje obilaskom i procjenom terena, a završava prostorom koji je lakši za korištenje, održavanje i dugoročno planiranje.
        </p>
      </div>

      <div class="mx-auto mt-10 grid max-w-5xl gap-4 sm:grid-cols-3">
        <figure
          v-for="image in teamImages"
          :key="image.src"
          class="overflow-hidden border theme-border theme-panel"
        >
          <NuxtImg
            :src="image.src"
            :alt="image.alt"
            width="800"
            height="900"
            sizes="(max-width: 639px) 100vw, 33vw"
            fit="cover"
            quality="78"
            format="webp"
            class="h-64 w-full object-cover sm:h-72"
            loading="lazy"
          />
        </figure>
      </div>

      <aside class="mx-auto mt-10 max-w-3xl">
        <div class="border-t pt-8 text-center theme-border">
          <p class="font-heading text-2xl leading-tight text-[var(--accent-soft)]">
            "Dobar vrt traži plan, mjeru i kvalitetnu izvedbu."
          </p>
          <ul class="mt-8 space-y-5 text-left text-sm leading-7 theme-muted">
            <li class="mx-auto flex max-w-2xl gap-3">
              <span class="mt-2 h-2 w-2 shrink-0 rounded-full bg-[var(--rast-accent)]" />
              <span>Višegodišnje iskustvo u hortikulturi, održavanju okućnica i pripremi terena.</span>
            </li>
            <li class="mx-auto flex max-w-2xl gap-3">
              <span class="mt-2 h-2 w-2 shrink-0 rounded-full bg-[var(--rast-accent)]" />
              <span>Pažljiv odnos prema privatnim i poslovnim prostorima te uredna organizacija radova.</span>
            </li>
            <li class="mx-auto flex max-w-2xl gap-3">
              <span class="mt-2 h-2 w-2 shrink-0 rounded-full bg-[var(--rast-accent)]" />
              <span>Rješenja prilagođena tlu, namjeni prostora i ritmu održavanja tijekom sezone.</span>
            </li>
          </ul>
        </div>
      </aside>
    </div>
  </section>
</template>
