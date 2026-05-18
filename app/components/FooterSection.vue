<script setup lang="ts">
import { siteContact, siteNavigation } from "~/data/site"
</script>

<template>
  <footer class="px-4 py-8 sm:px-6 lg:px-8">
    <div class="mx-auto max-w-6xl border-t pt-8 text-center text-sm theme-border theme-soft">
      <p>{{ siteContact.companyName }} · {{ siteContact.serviceArea }}</p>

      <nav aria-label="Footer navigacija">
        <ul class="mt-5 flex flex-wrap items-center justify-center gap-4 uppercase tracking-[0.18em]">
          <li v-for="item in siteNavigation" :key="item.to">
            <NuxtLink :to="item.to" class="transition hover:text-[var(--text-strong)]">
              {{ item.label }}
            </NuxtLink>
          </li>
        </ul>
      </nav>
    </div>
  </footer>
</template>
