<script setup lang="ts">
import { computed } from "vue";

const props = defineProps<{
  articleCount: number;
  sourceCount: number;
  yearRange: string;
}>();

const summaryCards = computed(() => [
  { label: "Artikel", value: `${props.articleCount}` },
  { label: "Sumber", value: `${props.sourceCount}` },
  { label: "Arsip", value: props.yearRange },
]);
</script>

<template>
  <aside class="hidden xl:flex xl:w-75 xl:flex-col xl:gap-5 xl:p-5">
    <div class="overflow-hidden rounded-4xl bg-slate-950 p-6 text-white shadow-[0_30px_90px_rgba(15,23,42,0.22)]">
      <p class="font-mono text-xs uppercase tracking-[0.32em] text-amber-300">Meja Dudung</p>
      <h1 class="mt-4 font-display text-4xl leading-tight">
        Ringkasan cepat untuk pembaca yang ingin langsung masuk ke inti berita.
      </h1>
      <p class="mt-4 text-sm leading-7 text-slate-300">
        Lihat gambaran datanya, lalu lanjutkan ke artikel yang ingin kamu baca.
      </p>
    </div>

    <div class="rounded-4xl border border-white/60 bg-white/70 p-5 shadow-sm backdrop-blur">
      <p class="text-xs font-semibold uppercase tracking-[0.24em] text-slate-500">Sekilas Data</p>
      <div class="mt-4 grid gap-3">
        <div
          v-for="card in summaryCards"
          :key="card.label"
          class="rounded-[1.4rem] bg-slate-100 px-4 py-4"
        >
          <p class="text-xs uppercase tracking-[0.2em] text-slate-500">{{ card.label }}</p>
          <p class="mt-2 font-display text-3xl text-slate-950">{{ card.value }}</p>
        </div>
      </div>
    </div>

    <div class="rounded-4xl border border-white/60 bg-[linear-gradient(135deg,rgba(14,116,144,0.12),rgba(245,158,11,0.18))] p-5 shadow-sm">
      <p class="text-xs font-semibold uppercase tracking-[0.24em] text-slate-500">Yang Bisa Dilakukan</p>
      <div class="mt-4 flex flex-wrap gap-2">
        <span class="rounded-full bg-white/80 px-3 py-2 text-sm text-slate-700">Pencarian</span>
        <span class="rounded-full bg-white/80 px-3 py-2 text-sm text-slate-700">Filter Penulis</span>
        <span class="rounded-full bg-white/80 px-3 py-2 text-sm text-slate-700">Terbaru/Terlama</span>
        <span class="rounded-full bg-white/80 px-3 py-2 text-sm text-slate-700">Kartu/Daftar</span>
      </div>
    </div>
  </aside>
</template>
