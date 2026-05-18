<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from "vue"
import { siteContact } from "~/data/site"

const studioNotes = [
  "Uređenje okućnica",
  "Košnja i održavanje",
  "Krčenje terena",
  "Navodnjavanje",
]

const heroImages = [
  {
    src: "https://images.pexels.com/photos/25972319/pexels-photo-25972319.jpeg?cs=srgb&dl=pexels-enrique-25972319.jpg&fm=jpg",
    alt: "Uređena vrtna terasa i dvorište s bogatim zelenilom",
  },
  {
    src: "https://images.pexels.com/photos/37031107/pexels-photo-37031107.jpeg?cs=srgb&dl=pexels-neville-hawkins-558322852-37031107.jpg&fm=jpg",
    alt: "Vrtna staza kroz gusto zelenilo i cvjetni vrt",
  },
  {
    src: "https://images.pexels.com/photos/12030367/pexels-photo-12030367.jpeg?cs=srgb&dl=pexels-alexquezada-12030367.jpg&fm=jpg",
    alt: "Uređeni grmovi i miran vrtni prolaz",
  },
  {
    src: "https://images.pexels.com/photos/6728933/pexels-photo-6728933.jpeg?cs=srgb&dl=pexels-magic-k-24827758-6728933.jpg&fm=jpg",
    alt: "Košnja trave na sunčanom dvorištu",
  },
]

const activeImageIndex = ref(0)
let heroInterval: ReturnType<typeof setInterval> | undefined

onMounted(() => {
  heroInterval = window.setInterval(() => {
    activeImageIndex.value = (activeImageIndex.value + 1) % heroImages.length
  }, 4500)
})

onBeforeUnmount(() => {
  if (heroInterval) {
    window.clearInterval(heroInterval)
  }
})
</script>

<template>
  <section aria-labelledby="hero-title" class="relative isolate overflow-hidden">
    <div aria-hidden="true" class="absolute inset-0">
      <div class="absolute inset-0">
        <img
          v-for="(image, index) in heroImages"
          :key="image.src"
          :src="image.src"
          :alt="image.alt"
          class="absolute inset-0 h-full w-full object-cover transition-opacity duration-[1400ms]"
          :class="index === activeImageIndex ? 'opacity-100' : 'opacity-0'"
          loading="eager"
        >
      </div>
    </div>

    <Navbar />

    <div class="relative z-10 mx-auto max-w-6xl px-4 pb-16 pt-28 sm:px-6 sm:pb-20 sm:pt-32 lg:px-8 lg:pb-24">
      <div class="mx-auto max-w-4xl">
        <div class="hero-glass text-center">
          <p class="text-[0.72rem] uppercase tracking-[0.34em] text-[var(--rast-green)]">
            Hortikultura Zagreb i okolica
          </p>
          <h1
            id="hero-title"
            class="font-heading mt-5 text-[2.9rem] leading-[0.94] theme-text sm:text-[4.2rem] lg:text-[5.8rem]"
          >
            Mirniji vrt,
            <span class="text-[var(--accent-soft)]">jasniji prostor</span>
            i radovi koji ne djeluju improvizirano.
          </h1>
          <p class="mx-auto mt-6 max-w-2xl text-base leading-8 theme-text sm:text-lg">
            {{ siteContact.companyName }} pristupa okućnici kao cjelini: izgled, funkcija i održavanje moraju biti usklađeni, bez viška elemenata i bez nejasnog procesa na terenu.
          </p>

          <div class="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-center">
            <a
              :href="siteContact.phoneHref"
              class="inline-flex min-h-12 items-center justify-center border border-[var(--rast-accent)] px-6 text-sm font-medium uppercase tracking-[0.16em] theme-text transition hover:bg-[var(--rast-accent)] hover:text-[var(--button-contrast)]"
            >
              Nazovite odmah
            </a>
            <NuxtLink
              to="/#kontakt"
              class="inline-flex min-h-12 items-center justify-center border border-[var(--rast-accent)] px-6 text-sm font-medium uppercase tracking-[0.16em] theme-text transition hover:bg-[var(--rast-accent)] hover:text-[var(--button-contrast)]"
            >
              Pošaljite upit
            </NuxtLink>
          </div>
        </div>

        <aside class="hero-glass mx-auto mt-12 max-w-3xl">
          <div class="text-center">
            <p class="text-[0.7rem] uppercase tracking-[0.32em] theme-soft">Landscape studio pristup</p>
            <p class="mx-auto mt-5 max-w-2xl text-sm leading-8 theme-muted">
              Uređenje okućnica, košnja trave, krčenje terena i navodnjavanje za prostore koji trebaju mirniji vizualni ritam i jasniju organizaciju.
            </p>

            <ul class="mt-7 grid gap-3 border-t pt-6 text-sm theme-muted theme-border sm:grid-cols-2">
              <li v-for="note in studioNotes" :key="note" class="flex items-center justify-between gap-4">
                <span class="text-left">{{ note }}</span>
                <span class="h-2 w-2 rounded-full bg-[var(--rast-accent)]" />
              </li>
            </ul>

            <div class="mx-auto mt-8 max-w-xl border-t pt-6 theme-border">
              <p class="font-heading text-2xl theme-text">{{ siteContact.serviceArea }}</p>
              <p class="mt-2 text-sm leading-7 theme-soft">
                Izlazak na teren, procjena i dogovor radova prema stvarnom stanju parcele ili dvorišta.
              </p>
            </div>
          </div>
        </aside>
      </div>
    </div>
  </section>
</template>
