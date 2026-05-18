<script setup lang="ts">
const galleryItems = [
  {
    src: "/images/rast-assets/4.jpg",
    alt: "Uređena travnata površina uz ogradu i kolni ulaz nakon hortikulturnih radova",
    eyebrow: "Travnjak i prilaz",
    title: "Ulazni dio okućnice treba biti čist, pregledan i jednostavan za održavanje.",
    description:
      "Na ovakvim površinama važni su ravni rubovi, dobro pripremljeno tlo i travnjak koji se lako održava kroz sezonu.",
  },
  {
    src: "/images/rast-assets/5.jpg",
    alt: "Završeni travnjak i uređeni rubovi dvorišta uz terasu i pristupnu zonu",
    eyebrow: "Rubovi i prijelazi",
    title: "Prijelaz između terase, staze i travnjaka mora ostati funkcionalan i vizualno uredan.",
    description:
      "Dobro izvedeni rubovi smanjuju rasipanje materijala, olakšavaju košnju i čuvaju završni izgled dvorišta.",
  },
  {
    src: "/images/rast-assets/3.jpg",
    alt: "Detalj izvedenog travnjaka i hortikulturnog uređenja u privatnoj okućnici",
    eyebrow: "Sadnja i završna obrada",
    title: "Detalji sadnje i završne obrade često najviše određuju konačan dojam vrta.",
    description:
      "Kombinacija travnjaka, sadnje i čvrstih rubova daje prostoru jasnoću i olakšava daljnje održavanje.",
  },
  {
    src: "/images/rast-assets/6.jpg",
    alt: "Pogled na uređenu površinu nakon hortikulturne pripreme i izvedbe",
    eyebrow: "Priprema tla",
    title: "Kvalitetna priprema terena temelj je za zdrav travnjak, sadnju i ravnomjeran rast.",
    description:
      "Bez dobre podloge nema stabilnog rezultata, zato pripremi tla i nivelaciji pristupamo jednako ozbiljno kao završnim radovima.",
  },
  {
    src: "/images/rast-assets/8.jpg",
    alt: "Primjer završenog hortikulturnog projekta s naglaskom na raspored zelenila",
    eyebrow: "Kompozicija vrta",
    title: "Raspored zelenila, praznog prostora i čvrstih elemenata mora biti u dobroj ravnoteži.",
    description:
      "Takva kompozicija daje vrtu prirodan ritam i ostavlja dovoljno prostora za kretanje, boravak i buduće održavanje.",
  },
  {
    src: "/images/rast-assets/9.jpg",
    alt: "Detalj prostora nakon hortikulturne izvedbe i uređenja terena",
    eyebrow: "Završni detalji",
    title: "Završni detalji pokazuju koliko je pažnje posvećeno izvedbi i održavanju vrta.",
    description:
      "Upravo ovakvi kadrovi najbolje pokazuju razliku između brzog zahvata i promišljenog hortikulturnog rada.",
  },
  {
    src: "/images/rast-assets/18.jpg",
    alt: "Vertikalni prikaz uređenog vanjskog prostora s biljkama i čistim linijama",
    eyebrow: "Višerazinska sadnja",
    title: "Na užim i višim zonama posebno su važni izbor biljaka, razmak sadnje i kontrola rasta.",
    description:
      "Takvi prostori traže precizniji raspored zelenila kako bi ostali pregledni, zdravi i jednostavni za njegu.",
  },
  {
    src: "/images/rast-assets/20.jpg",
    alt: "Primjer izvedenih radova na okućnici i pripremi prostora",
    eyebrow: "Radovi na terenu",
    title: "Hortikulturni zahvati ne završavaju sadnjom, nego uključuju pripremu, rezidbu i red na lokaciji.",
    description:
      "Fotografije izvedbe pokazuju kako izgleda radni proces prije nego prostor dobije završni oblik.",
  },
  {
    src: "/images/rast-assets/22.jpg",
    alt: "Vertikalna fotografija izvedenog vanjskog prostora nakon hortikulturnih radova",
    eyebrow: "Širi pogled",
    title: "Širi kadar pomaže pokazati odnos travnjaka, sadnje i komunikacijskih površina u cjelini.",
    description:
      "Takav pregled projekta klijentu daje bolju sliku o tome kako završeni prostor funkcionira kao cjelina.",
  },
]
</script>

<template>
  <section id="galerija" class="scroll-mt-28 px-4 py-14 sm:scroll-mt-32 sm:px-6 sm:py-18 lg:px-8">
    <div class="mx-auto max-w-6xl border-t pt-12 theme-border">
      <div class="mx-auto max-w-3xl text-center">
        <p class="text-[0.72rem] uppercase tracking-[0.32em] text-[var(--rast-green)]">Galerija</p>
        <h2 class="font-heading mt-4 text-3xl leading-tight theme-text sm:text-4xl">
          Stvarni radovi, stvarni vrtovi i stvarni rezultati na terenu.
        </h2>
        <p class="mx-auto mt-5 max-w-2xl text-sm leading-8 theme-muted sm:text-base">
          Galerija prikazuje fotografije iz stvarnih zahvata, od pripreme tla i sadnje do završnog izgleda travnjaka, staza i zelenih zona.
        </p>
      </div>

      <div class="mx-auto mt-10 grid max-w-6xl gap-6 md:grid-cols-2 xl:grid-cols-3">
        <figure
          v-for="item in galleryItems"
          :key="item.src"
          class="border px-5 py-5 text-left theme-border theme-panel"
        >
          <NuxtImg
            :src="item.src"
            :alt="item.alt"
            width="900"
            height="900"
            sizes="(max-width: 767px) 100vw, (max-width: 1279px) 50vw, 33vw"
            fit="cover"
            quality="78"
            format="webp"
            class="h-72 w-full object-cover"
            loading="lazy"
          />
          <figcaption class="mt-4">
            <div class="flex items-center gap-3">
              <span class="h-2 w-2 rounded-full bg-[var(--rast-accent)]" />
              <p class="text-[0.72rem] uppercase tracking-[0.28em] theme-soft">{{ item.eyebrow }}</p>
            </div>
            <h3 class="font-heading mt-4 text-2xl theme-text">
              {{ item.title }}
            </h3>
            <p class="mt-4 text-sm leading-7 theme-muted">
              {{ item.description }}
            </p>
          </figcaption>
        </figure>
      </div>
    </div>
  </section>
</template>
