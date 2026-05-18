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
    src: "/images/rast-assets/13.jpg",
    alt: "Fotografija završenog uređenja okućnice u prirodnom zelenom tonu",
  },
  {
    src: "/images/rast-assets/14.jpg",
    alt: "Pogled na hortikulturno uređen prostor uz travnjak i pristupnu zonu",
  },
  {
    src: "/images/rast-assets/2.jpg",
    alt: "Novo postavljen travnjak između objekata u uređenoj okućnici",
  },
  {
    src: "/images/rast-assets/4.jpg",
    alt: "Uređena travnata površina uz ogradu i kolni ulaz nakon hortikulturnih radova",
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
        />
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
            Okućnica koja izgleda
            <span class="text-[var(--accent-soft)]">njegovano, prirodno</span>
            i lako se održava.
          </h1>
          <p class="mx-auto mt-6 max-w-2xl text-base leading-8 theme-text sm:text-lg">
            {{ siteContact.companyName }} uređuje vrtove, dvorišta i zelene zone s jasnim planom radova, od pripreme terena i sadnje do završne obrade travnjaka i sustava navodnjavanja.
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
            <p class="text-[0.7rem] uppercase tracking-[0.32em] theme-soft">Praktičan pristup hortikulturi</p>
            <p class="mx-auto mt-5 max-w-2xl text-sm leading-8 theme-muted">
              Radimo uređenje okućnica, košnju trave, krčenje terena i navodnjavanje za privatne i poslovne prostore kojima trebaju urednost, funkcionalnost i pouzdano održavanje.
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
                Dolazimo na lokaciju, procjenjujemo stanje terena i predlažemo zahvat koji odgovara prostoru i načinu korištenja.
              </p>
            </div>
          </div>
        </aside>
      </div>
    </div>
  </section>
</template>
