<template>
  <section class="flex flex-col items-center h-full w-full overflow-hidden">
    <div class="w-full">

      <img src="/design/green_light_bg1.svg" alt="leaf_1" class="absolute md:mx-20 lg:mx-60" />
            <img src="/design/green_light_bg2.svg" alt="leaf_2" class="absolute top-40 lg:top-80 md:mx-20 lg:mx-60" />
                  <img src="/design/green_light_bg3.svg" alt="leaf_3" class="absolute top-160 lg:top-340 md:mx-20 lg:mx-60" />
    </div>
      <div class="absolute w-full">
            <Navbar />
      </div>
      <div class="absolute top-20 md:top-25 text-gray-200 flex flex-col items-center justify-center">
        <img src="/logo/logo_rast_light.svg" alt="Company logo" class="w-60 md:w-80 mt-15 md:mt-20 drop-shadow-2xl">
        <h2 class="uppercase pt-2 md:pt-3 text-[#cd783e] tracking-widest text-[1.67rem] md:text-[2.22rem]">hortikultura</h2>
        <img src="/logo/logo_small_dark.svg" alt="Company logo" class="w-60 md:w-80 mt-15 md:mt-20 drop-shadow-2xl">
        <p class="w-60 text-center text-lg tracking-widest pt-5">projektiranje, uređenje i održavanje zelenih površina</p>
        <a href="" class="mt-10 bg-[#cd783e] text-white py-2 px-4 rounded hover:bg-[#b86a35] shadow-md">nazovite odmah</a>
        <a href="" class="mt-5 text-gray-300 hover:text-[#1c995a] border border-gray-300 py-2 px-7 rounded">pošaljite upit</a>
      </div>
  </section>
</template>