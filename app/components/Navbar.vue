<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from "vue"
import { siteContact, siteNavigation } from "~/data/site"

const isMenuOpen = ref(false)
const isVisible = ref(true)
const hasScrolled = ref(false)
const { isDark, toggleTheme } = useThemeMode()

const logoSrc = computed(() => (isDark.value ? "/logo/logo_small_light.svg" : "/logo/logo_small_dark.svg"))
const toggleLabel = computed(() => (isDark.value ? "Prebaci na svijetlu temu" : "Prebaci na tamnu temu"))

let lastScrollY = 0

function toggleMenu() {
  isMenuOpen.value = !isMenuOpen.value
  if (isMenuOpen.value) {
    isVisible.value = true
  }
}

function closeMenu() {
  isMenuOpen.value = false
}

function handleScroll() {
  if (!import.meta.client) {
    return
  }

  const currentScrollY = window.scrollY

  if (currentScrollY <= 16) {
    hasScrolled.value = false
    isVisible.value = true
    lastScrollY = currentScrollY
    return
  }

  hasScrolled.value = true

  if (isMenuOpen.value) {
    isVisible.value = true
    lastScrollY = currentScrollY
    return
  }

  if (currentScrollY > lastScrollY + 8) {
    isVisible.value = false
  } else if (currentScrollY < lastScrollY - 8) {
    isVisible.value = true
  }

  lastScrollY = currentScrollY
}

watch(isMenuOpen, (menuOpen) => {
  if (menuOpen) {
    isVisible.value = true
  }
})

onMounted(() => {
  lastScrollY = window.scrollY
  window.addEventListener("scroll", handleScroll, { passive: true })
})

onBeforeUnmount(() => {
  window.removeEventListener("scroll", handleScroll)
})
</script>

<template>
  <header
    class="fixed inset-x-0 top-0 z-50 transition-transform duration-300 ease-out"
    :class="isVisible ? 'translate-y-0' : '-translate-y-full'"
  >
    <div class="px-4 py-4 sm:px-6 lg:px-8">
      <div class="navbar-glass mx-auto max-w-6xl px-4 py-4 sm:px-5">
        <div class="grid grid-cols-[1fr_auto] items-center gap-4 md:grid-cols-[auto_1fr_auto]">
          <NuxtLink
            to="/"
            class="flex items-center gap-3 theme-text"
            aria-label="Početna stranica Rast hortikulture"
            @click="closeMenu"
          >
            <img
              :src="logoSrc"
              alt="Rast hortikultura logotip"
              class="h-9 w-auto"
              width="50"
              height="36"
            >
            <div>
              <p class="font-heading text-base leading-none tracking-[0.08em]">{{ siteContact.companyName }}</p>
              <p class="mt-1 text-[0.68rem] uppercase tracking-[0.3em] theme-soft">{{ siteContact.serviceArea }}</p>
            </div>
          </NuxtLink>

          <div class="hidden items-center gap-4 md:flex">
            <nav aria-label="Glavna navigacija" class="mx-auto">
              <ul class="flex items-center gap-7 text-[0.78rem] uppercase tracking-[0.24em] theme-soft">
                <li v-for="item in siteNavigation" :key="item.to">
                  <NuxtLink :to="item.to" class="transition hover:text-[var(--text-strong)]">
                    {{ item.label }}
                  </NuxtLink>
                </li>
              </ul>
            </nav>

            <button
              type="button"
              class="inline-flex h-11 items-center gap-3 border px-4 text-sm transition theme-border theme-text hover:border-[var(--rast-accent)]"
              :aria-label="toggleLabel"
              @click="toggleTheme"
            >
              <span class="relative flex h-5 w-10 items-center border px-[2px] theme-border">
                <span
                  class="h-3.5 w-3.5 rounded-full bg-[var(--rast-accent)] transition-transform"
                  :class="isDark ? 'translate-x-4' : 'translate-x-0'"
                />
              </span>
              <span>{{ isDark ? "Tamna" : "Svijetla" }}</span>
            </button>

            <a :href="siteContact.phoneHref" class="text-sm theme-muted transition hover:text-[var(--rast-accent)]">
              {{ siteContact.phoneDisplay }}
            </a>
          </div>

          <div class="ml-auto flex items-center gap-2 md:hidden">
            <button
              type="button"
              class="inline-flex h-11 items-center gap-2 border px-3 text-sm theme-border theme-text"
              :aria-label="toggleLabel"
              @click="toggleTheme"
            >
              <span class="relative flex h-5 w-9 items-center border px-[2px] theme-border">
                <span
                  class="h-3 w-3 rounded-full bg-[var(--rast-accent)] transition-transform"
                  :class="isDark ? 'translate-x-4' : 'translate-x-0'"
                />
              </span>
              <span class="text-xs uppercase tracking-[0.18em]">{{ isDark ? "T" : "S" }}</span>
            </button>

            <button
              type="button"
              class="inline-flex h-11 w-11 items-center justify-center border transition theme-border theme-text hover:border-[var(--rast-accent)]"
              :aria-expanded="isMenuOpen"
              aria-controls="mobile-navigation"
              aria-label="Otvori navigaciju"
              @click="toggleMenu"
            >
              <span class="relative block h-4 w-5">
                <span
                  class="absolute left-0 top-0 h-px w-5 bg-current transition"
                  :class="isMenuOpen ? 'top-[7px] rotate-45' : ''"
                />
                <span
                  class="absolute left-0 top-[7px] h-px w-5 bg-current transition"
                  :class="isMenuOpen ? 'opacity-0' : ''"
                />
                <span
                  class="absolute left-0 top-[14px] h-px w-5 bg-current transition"
                  :class="isMenuOpen ? 'top-[7px] -rotate-45' : ''"
                />
              </span>
            </button>
          </div>
        </div>

        <div
          v-if="isMenuOpen"
          id="mobile-navigation"
          class="navbar-menu-glass mt-5 border-t pt-5 md:hidden theme-border"
        >
          <nav aria-label="Mobilna navigacija">
            <ul class="space-y-4 text-sm uppercase tracking-[0.22em] theme-muted">
              <li v-for="item in siteNavigation" :key="item.to">
                <NuxtLink :to="item.to" class="block transition hover:text-[var(--text-strong)]" @click="closeMenu">
                  {{ item.label }}
                </NuxtLink>
              </li>
            </ul>
          </nav>

          <div class="mt-5 border-t pt-5 theme-border">
            <a :href="siteContact.phoneHref" class="block text-sm theme-text">
              {{ siteContact.phoneDisplay }}
            </a>
          </div>
        </div>
      </div>
    </div>
  </header>
</template>
