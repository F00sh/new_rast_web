<script setup lang="ts">
import { reactive } from "vue"
import { siteContact } from "~/data/site"

const form = reactive({
  name: "",
  phone: "",
  location: "",
  service: "",
  message: "",
})

function submitInquiry() {
  if (!import.meta.client) {
    return
  }

  const subject = encodeURIComponent(`Upit za hortikulturu - ${form.name || "Novi klijent"}`)
  const body = encodeURIComponent(
    [
      `Ime: ${form.name || "-"}`,
      `Telefon: ${form.phone || "-"}`,
      `Lokacija: ${form.location || "-"}`,
      `Usluga: ${form.service || "-"}`,
      "",
      form.message || "Molim ponudu i povratni kontakt.",
    ].join("\n"),
  )

  window.location.href = `${siteContact.emailHref}?subject=${subject}&body=${body}`
}
</script>

<template>
  <section id="kontakt" class="scroll-mt-28 px-4 py-14 sm:scroll-mt-32 sm:px-6 sm:py-18 lg:px-8">
    <div class="mx-auto max-w-6xl border-t pt-12 theme-border">
      <div class="mx-auto max-w-3xl text-center">
          <p class="text-[0.72rem] uppercase tracking-[0.32em] text-[var(--rast-green)]">Kontakt</p>
          <h2 class="font-heading mt-4 text-3xl leading-tight theme-text sm:text-4xl">
            Ako prostor traži ozbiljniji red, prvi korak je jednostavan.
          </h2>
          <p class="mx-auto mt-5 max-w-xl text-sm leading-8 theme-muted sm:text-base">
            Pošaljite nekoliko rečenica o lokaciji i vrsti radova. Za brži dogovor možete i nazvati.
          </p>

          <div class="mt-8 space-y-2 text-sm theme-soft">
            <p>{{ siteContact.phoneDisplay }}</p>
            <p>{{ siteContact.email }}</p>
            <p>{{ siteContact.serviceArea }}</p>
          </div>
      </div>

        <form class="mx-auto mt-10 grid max-w-3xl gap-4" @submit.prevent="submitInquiry">
          <input
            v-model="form.name"
            type="text"
            name="name"
            class="min-h-12 border px-4 outline-none transition theme-border-strong theme-field focus:border-[var(--rast-accent)]"
            placeholder="Ime i prezime"
          >
          <div class="grid gap-4 sm:grid-cols-2">
            <input
              v-model="form.phone"
              type="tel"
              name="phone"
              class="min-h-12 border px-4 outline-none transition theme-border-strong theme-field focus:border-[var(--rast-accent)]"
              placeholder="Telefon"
            >
            <input
              v-model="form.location"
              type="text"
              name="location"
              class="min-h-12 border px-4 outline-none transition theme-border-strong theme-field focus:border-[var(--rast-accent)]"
              placeholder="Lokacija"
            >
          </div>
          <input
            v-model="form.service"
            type="text"
            name="service"
            class="min-h-12 border px-4 outline-none transition theme-border-strong theme-field focus:border-[var(--rast-accent)]"
            placeholder="Vrsta usluge"
          >
          <textarea
            v-model="form.message"
            name="message"
            rows="6"
            class="border px-4 py-3 outline-none transition theme-border-strong theme-field focus:border-[var(--rast-accent)]"
            placeholder="Opišite što treba urediti."
          />
          <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p class="text-center text-xs leading-6 theme-soft sm:text-left">
              Slanje otvara email s unaprijed ispunjenim podacima.
            </p>
            <button
              type="submit"
              class="inline-flex min-h-12 items-center justify-center border border-[var(--rast-accent)] px-6 text-sm font-medium uppercase tracking-[0.16em] theme-text transition hover:bg-[var(--rast-accent)] hover:text-[var(--button-contrast)]"
            >
              Pošaljite upit
            </button>
          </div>
        </form>
    </div>
  </section>
</template>
