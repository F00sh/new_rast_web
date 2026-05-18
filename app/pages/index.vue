<script setup lang="ts">
useSeoMeta({
  title: "Rast hortikultura | Hortikultura i uređenje okućnica u Zagrebu",
  description: "Rast hortikultura pruža uređenje okućnica, košnju trave, krčenje terena, navodnjavanje i održavanje dvorišta u Zagrebu i okolici.",
  ogTitle: "Rast hortikultura | Zagreb i okolica",
  ogDescription: "Pouzdani hortikulturni radovi za privatne i poslovne prostore, od pripreme terena do završnog uređenja.",
  twitterCard: "summary_large_image",
})

useHead({
  htmlAttrs: {
    lang: "hr",
  },
  script: [
    {
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "LocalBusiness",
        name: "Rast hortikultura",
        areaServed: "Zagreb i okolica",
        description:
          "Hortikultura, uređenje okućnica, košnja trave, krčenje terena, navodnjavanje i održavanje dvorišta.",
        telephone: "+385991234567",
        email: "kontakt@rast-hortikultura.hr",
      }),
    },
  ],
})
</script>

<template>
  <main>
    <HeroSection />
    <ServicesSection />
    <AboutSection />
    <GallerySection />
    <CtaSection />
    <FooterSection />
  </main>
</template>
