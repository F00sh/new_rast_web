<template>
  <section id="galerija" class="scroll-mt-28 px-4 py-14 sm:scroll-mt-32 sm:px-6 sm:py-18 lg:px-8">
    <div class="mx-auto max-w-6xl border-t pt-12 theme-border">
      <div class="mx-auto max-w-3xl text-center">
        <p class="text-[0.72rem] uppercase tracking-[0.32em] text-[var(--rast-green)]">Galerija</p>
        <h2 class="font-heading mt-4 text-3xl leading-tight theme-text sm:text-4xl">
          Prije i poslije radovi trebaju govoriti sami za sebe.
        </h2>
        <p class="mx-auto mt-5 max-w-2xl text-sm leading-8 theme-muted sm:text-base">
          Ovdje je prostor namijenjen stvarnim fotografijama projekata, s naglaskom na kontrast između početnog stanja i završnog rezultata.
        </p>
      </div>

      <div class="mx-auto mt-10 grid max-w-5xl gap-6 md:grid-cols-2">
        <figure class="border px-5 py-5 text-left theme-border theme-panel">
          <img
            src="https://images.pexels.com/photos/6728933/pexels-photo-6728933.jpeg?cs=srgb&dl=pexels-magic-k-24827758-6728933.jpg&fm=jpg"
            alt="Košnja i priprema travnjaka prije završnog uređenja"
            class="h-72 w-full object-cover"
            loading="lazy"
          >
          <figcaption class="mt-4">
            <div class="flex items-center gap-3">
              <span class="h-2 w-2 rounded-full bg-[var(--rast-accent)]" />
              <p class="text-[0.72rem] uppercase tracking-[0.28em] theme-soft">Prije</p>
            </div>
            <h3 class="font-heading mt-4 text-2xl theme-text">
              Početno stanje s više rasta, nejasnim rubovima i većom količinom posla na terenu.
            </h3>
            <p class="mt-4 text-sm leading-7 theme-muted">
              Privremeni primjer za fazu pripreme: košnja, čišćenje i vraćanje prostora u kontroliraniji ritam prije završnog uređenja.
            </p>
          </figcaption>
        </figure>

        <figure class="border px-5 py-5 text-left theme-border theme-panel">
          <img
            src="https://images.pexels.com/photos/25972319/pexels-photo-25972319.jpeg?cs=srgb&dl=pexels-enrique-25972319.jpg&fm=jpg"
            alt="Uređeno dvorište i vrt nakon hortikulturnih radova"
            class="h-72 w-full object-cover"
            loading="lazy"
          >
          <figcaption class="mt-4">
            <div class="flex items-center gap-3">
              <span class="h-2 w-2 rounded-full bg-[var(--rast-accent)]" />
              <p class="text-[0.72rem] uppercase tracking-[0.28em] theme-soft">Poslije</p>
            </div>
            <h3 class="font-heading mt-4 text-2xl theme-text">
              Mirniji raspored, čišće linije i vrt koji ostavlja profesionalniji završni dojam.
            </h3>
            <p class="mt-4 text-sm leading-7 theme-muted">
              Privremeni primjer željenog završnog rezultata: uređen vrt i dvorište koje je lakše za održavanje i vizualno jasnije.
            </p>
          </figcaption>
        </figure>
      </div>
    </div>
  </section>
</template>
