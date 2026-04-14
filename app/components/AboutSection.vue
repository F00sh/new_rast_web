<script setup lang="ts">
const principles = [
  "Dolazak na teren i realna procjena prije početka radova.",
  "Jasna izvedba bez nepotrebnog vizualnog ili tehničkog viška.",
  "Rješenja koja dobro izgledaju odmah, ali i nakon sezone korištenja.",
]
</script>

<template>
  <section id="o-nama" class="section-shell pt-0">
    <div class="section-frame about-frame">
      <div class="about-copy">
        <p class="section-kicker">Pristup</p>
        <h2 class="section-title max-w-2xl">Hortikultura vođena kompozicijom prostora, a ne generičnim paketima usluga.</h2>
        <p class="section-text mt-5 max-w-2xl">
          Rast hortikultura radi na privatnim i poslovnim okućnicama koje traže uredan karakter, kvalitetnu izvedbu i održavanje
          koje ima smisla dugoročno. Fokus je na prostoru koji ostaje čist, funkcionalan i miran u dojmu.
        </p>
      </div>

      <div class="about-grid">
        <article class="about-highlight">
          <p class="text-[0.72rem] uppercase tracking-[0.28em] text-[var(--rast-accent)]">Način rada</p>
          <div class="mt-6 space-y-4">
            <div v-for="principle in principles" :key="principle" class="about-point">
              {{ principle }}
            </div>
          </div>
        </article>

        <aside class="about-aside">
          <div class="about-stat">
            <span class="about-stat-label">Područje</span>
            <p class="font-heading text-3xl text-white">Zagreb</p>
            <p class="mt-2 text-sm leading-7 text-white/66">Brz izlazak na teren i dogovor za okolicu Zagreba.</p>
          </div>
          <div class="about-stat">
            <span class="about-stat-label">Fokus projekta</span>
            <p class="font-heading text-3xl text-white">Mirna forma</p>
            <p class="mt-2 text-sm leading-7 text-white/66">Čiste linije, kontrolirana vegetacija i održiva organizacija vrta.</p>
          </div>
        </aside>
      </div>
    </div>
  </section>
</template>
