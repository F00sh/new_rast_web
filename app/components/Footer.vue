<template>
  <footer class="bg-neutral-900 text-neutral-300">
    <div class="max-w-7xl mx-auto px-6 py-12 grid gap-10 md:grid-cols-4">
      
      <!-- Brand -->
      <div>
        <h3 class="text-xl font-semibold text-white mb-4">
          Rast hortikultura
        </h3>
        <p class="text-sm leading-relaxed">
          Planiranje i izvedba zelenih površina, uređenje okućnica, sadnja,
          održavanje i sustavi navodnjavanja.
        </p>
      </div>

      <!-- Usluge -->
      <div>
        <h4 class="text-white font-medium mb-4">Usluge</h4>
        <ul class="space-y-2 text-sm">
          <li>Košnja i krčenje</li>
          <li>Sječa drva</li>
          <li>Uređenje okućnica</li>
          <li>Sadnja i održavanje</li>
          <li>Ukrasni kamen</li>
          <li>Navodnjavanje</li>
        </ul>
      </div>

      <!-- Navigacija -->
      <div>
        <h4 class="text-white font-medium mb-4">Navigacija</h4>
        <ul class="space-y-2 text-sm">
          <li><NuxtLink to="/">Početna</NuxtLink></li>
          <li><NuxtLink to="/usluge">Usluge</NuxtLink></li>
          <li><NuxtLink to="/o-nama">O nama</NuxtLink></li>
          <li><NuxtLink to="/kontakt">Kontakt</NuxtLink></li>
        </ul>
      </div>

      <!-- Kontakt -->
      <div>
        <h4 class="text-white font-medium mb-4">Kontakt</h4>
        <ul class="space-y-2 text-sm">
          <li>📍 Zagreb i okolica</li>
          <li>📞 +385 99 123 4567</li>
          <li>✉️ info@rast-hortikultura.hr</li>
        </ul>

        <a
          href="tel:+385991234567"
          class="inline-block mt-4 bg-green-600 hover:bg-green-500 text-white text-sm font-medium px-4 py-2 rounded-xl transition"
        >
          Nazovi nas
        </a>
      </div>
    </div>

    <!-- Bottom bar -->
    <div class="border-t border-neutral-800">
      <div class="max-w-7xl mx-auto px-6 py-4 flex flex-col md:flex-row items-center justify-between text-xs text-neutral-500">
        <p>© {{ new Date().getFullYear() }} Rast hortikultura. Sva prava pridržana.</p>
        <p class="mt-2 md:mt-0">Izrada web stranice</p>
      </div>
    </div>
  </footer>
</template>