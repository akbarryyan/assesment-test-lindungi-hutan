<script setup lang="ts">
defineProps<{
  articleCount: number;
  authorCount: number;
  view: "card" | "list";
}>();

defineEmits<{
  changeView: [value: "card" | "list"];
}>();
</script>

<template>
  <header class="mb-6 rounded-[1.75rem] border border-white/60 bg-white/65 px-4 py-4 shadow-sm backdrop-blur sm:px-5 xl:px-6">
    <div class="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
      <div>
        <p class="font-mono text-xs uppercase tracking-[0.28em] text-slate-500">Ruang Berita Dudung</p>
        <h2 class="mt-2 font-display text-2xl text-slate-950 sm:text-3xl">Penjelajah Artikel</h2>
        <p class="mt-1 text-sm text-slate-500">
          Menampilkan {{ articleCount }} artikel aktif dari {{ authorCount }} author berbeda.
        </p>
      </div>

      <div class="flex flex-wrap items-center gap-2 sm:gap-3">
        <button
          class="rounded-full px-4 py-2 text-sm font-semibold transition"
          :class="view === 'card' ? 'bg-slate-950 text-white' : 'bg-white text-slate-600 hover:text-slate-950'"
          @click="$emit('changeView', view === 'card' ? 'list' : 'card')"
        >
          Tampilkan mode {{ view === "card" ? "list" : "card" }}
        </button>
      </div>
    </div>
  </header>
</template>
