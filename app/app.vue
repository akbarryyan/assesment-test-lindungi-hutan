<script setup lang="ts">
import { computed, onMounted, ref } from "vue";
import { useHead } from "nuxt/app";
import { useArticles } from "../composables/useArticles";
import ArticleCard from "../components/ui/ArticleCard.vue";
import ControlsBar from "../components/ui/ControlsBar.vue";
import Sidebar from "../components/layout/Sidebar.vue";

type ViewMode = "card" | "list";

const { articles, fetchArticles, loading, error } = useArticles();

const search = ref("");
const author = ref("");
const sort = ref<"newest" | "oldest">("newest");
const view = ref<ViewMode>("card");

useHead({
  title: "Dudung Artikel",
  meta: [
    {
      name: "description",
      content: "Jelajahi kumpulan artikel Dudung dengan pencarian, filter penulis, dan mode baca yang fleksibel.",
    },
  ],
});

onMounted(fetchArticles);

const authors = computed(() =>
  [...new Set(articles.value.map((article) => article.author).filter(Boolean))].sort(
    (first, second) => first.localeCompare(second),
  ),
);

const filteredArticles = computed(() => {
  const keyword = search.value.trim().toLowerCase();
  let data = [...articles.value];

  if (keyword) {
    data = data.filter((article) =>
      [article.title, article.description, article.author, article.source?.name]
        .filter(Boolean)
        .some((value) => value!.toLowerCase().includes(keyword)),
    );
  }

  if (author.value) {
    data = data.filter((article) => article.author === author.value);
  }

  data.sort((left, right) => {
    const leftDate = new Date(left.publishedAt).getTime();
    const rightDate = new Date(right.publishedAt).getTime();

    return sort.value === "newest" ? rightDate - leftDate : leftDate - rightDate;
  });

  return data;
});

const latestArticle = computed(() => filteredArticles.value[0] ?? articles.value[0] ?? null);

const articleCountLabel = computed(() =>
  `${filteredArticles.value.length} artikel ditampilkan`,
);

const sourceCount = computed(
  () => new Set(articles.value.map((article) => article.source?.name).filter(Boolean)).size,
);

const yearRange = computed(() => {
  const years = articles.value
    .map((article) => new Date(article.publishedAt).getFullYear())
    .filter((year) => Number.isFinite(year))
    .sort((first, second) => first - second);

  if (!years.length) {
    return "-";
  }

  return years[0] === years[years.length - 1]
    ? `${years[0]}`
    : `${years[0]}-${years[years.length - 1]}`;
});
</script>

<template>
  <div class="min-h-screen bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.9),rgba(255,255,255,0)_30%),linear-gradient(135deg,#f6efe6_0%,#d7e7f2_55%,#fef8ee_100%)] text-slate-900">
    <div class="mx-auto flex min-h-screen w-full max-w-[1440px] flex-col xl:flex-row">
      <Sidebar
        :article-count="articles.length"
        :source-count="sourceCount"
        :year-range="yearRange"
      />

      <main class="flex-1 px-4 py-4 sm:px-5 lg:px-6 lg:py-6 xl:pr-8">
        <section
          class="relative overflow-hidden rounded-[1.7rem] border border-white/60 bg-slate-950 px-4 py-5 text-white shadow-[0_24px_80px_rgba(15,23,42,0.24)] sm:rounded-[2rem] sm:px-7 sm:py-7 lg:px-8 lg:py-8"
        >
          <div class="absolute inset-y-0 right-0 hidden w-1/2 bg-[radial-gradient(circle_at_center,rgba(251,191,36,0.22),transparent_58%)] lg:block" />
          <div class="relative grid gap-5 sm:gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-end lg:gap-8">
            <div class="max-w-3xl">
              <p class="font-mono text-xs uppercase tracking-[0.35em] text-amber-300/90">
                Ruang Berita Dudung
              </p>
              <h1 class="mt-3 max-w-2xl font-display text-[2.15rem] leading-[1.02] sm:mt-4 sm:text-5xl sm:leading-[1.05] lg:text-[4rem]">
                Satu tempat untuk menelusuri berita dengan tampilan yang lebih hidup.
              </h1>
              <p class="mt-3 max-w-2xl text-sm leading-6 text-slate-300 sm:mt-4 sm:text-base sm:leading-7">
                Cari topik, pilih penulis, lalu ubah cara baca ke mode kartu atau daftar dalam satu
                alur yang ringkas.
              </p>

              <div class="mt-5 flex flex-wrap gap-2 text-sm text-slate-200 sm:mt-7 sm:gap-3">
                <div class="rounded-full border border-white/15 bg-white/10 px-3 py-2 text-xs backdrop-blur sm:px-4 sm:text-sm">
                  {{ articleCountLabel }}
                </div>
                <div class="rounded-full border border-white/15 bg-white/10 px-3 py-2 text-xs backdrop-blur sm:px-4 sm:text-sm">
                  {{ sourceCount }} sumber berita
                </div>
                <div class="rounded-full border border-white/15 bg-white/10 px-3 py-2 text-xs backdrop-blur sm:px-4 sm:text-sm">
                  Rentang tahun {{ yearRange }}
                </div>
              </div>
            </div>

            <div
              class="rounded-[1.4rem] border border-white/10 bg-white/10 p-4 backdrop-blur-xl sm:rounded-[1.75rem] sm:p-5 lg:p-6"
            >
              <p class="text-xs uppercase tracking-[0.28em] text-slate-300">Headline Pilihan</p>
              <template v-if="latestArticle">
                <p class="mt-3 text-sm text-amber-200">
                  {{ latestArticle.source?.name || "Redaksi Mandiri" }}
                </p>
                <h2 class="mt-2 font-display text-lg leading-snug sm:text-2xl">
                  {{ latestArticle.title }}
                </h2>
                <p class="mt-3 line-clamp-4 text-sm leading-6 text-slate-200 sm:line-clamp-3">
                  {{
                    latestArticle.description ||
                    latestArticle.content ||
                    "Buka artikel untuk melihat ringkasan lengkapnya."
                  }}
                </p>
                <div class="mt-4 flex flex-col gap-3 text-xs text-slate-300 sm:mt-5 sm:flex-row sm:items-center sm:justify-between">
                  <span>{{ latestArticle.author || "Penulis tidak diketahui" }}</span>
                  <a
                    :href="latestArticle.url"
                    target="_blank"
                    rel="noreferrer"
                    class="inline-flex w-fit rounded-full bg-amber-300 px-4 py-2 font-semibold text-slate-950 transition hover:bg-amber-200"
                  >
                    Baca headline
                  </a>
                </div>
              </template>
              <p v-else class="mt-4 text-sm text-slate-300">
                Data artikel akan muncul di sini setelah proses memuat selesai.
              </p>
            </div>
          </div>
        </section>

        <ControlsBar
          v-model:search="search"
          v-model:author="author"
          v-model:sort="sort"
          v-model:view="view"
          :authors="authors"
          :result-count="filteredArticles.length"
          class="mt-4 sm:mt-6"
        />

        <section class="mt-5 sm:mt-6">
          <div v-if="loading" class="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            <div
              v-for="item in 6"
              :key="item"
              class="h-72 animate-pulse rounded-[1.75rem] border border-white/50 bg-white/60"
            />
          </div>

          <div
            v-else
            class="space-y-5 sm:space-y-6"
          >
            <div class="flex flex-col gap-3 rounded-[1.4rem] border border-white/60 bg-white/60 px-4 py-4 shadow-sm backdrop-blur sm:rounded-[1.75rem] sm:px-6 sm:py-5 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p class="text-xs font-semibold uppercase tracking-[0.28em] text-slate-500">
                  Kumpulan Artikel
                </p>
                <h2 class="mt-2 font-display text-[1.85rem] leading-tight text-slate-950 sm:text-[2.2rem]">
                  Berita untuk dibaca hari ini
                </h2>
              </div>
              <p class="max-w-xl text-sm leading-6 text-slate-500">
                Temukan berita lebih cepat lewat pencarian, filter penulis, dan urutan tanggal.
              </p>
            </div>

            <div
              v-if="error"
              class="rounded-[1.4rem] border border-amber-200 bg-amber-50 px-4 py-4 text-amber-800 shadow-sm sm:rounded-[1.75rem] sm:px-6 sm:py-5"
            >
              <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p class="font-semibold">Mode fallback aktif</p>
                  <p class="mt-1 text-sm text-amber-700">{{ error }}</p>
                </div>
                <button
                  class="rounded-full bg-amber-500 px-5 py-2 text-sm font-semibold text-white transition hover:bg-amber-600"
                  @click="fetchArticles"
                >
                  Coba lagi
                </button>
              </div>
            </div>

            <div
              v-if="!filteredArticles.length"
              class="rounded-[1.4rem] border border-dashed border-slate-300 bg-white/70 px-4 py-10 text-center shadow-sm backdrop-blur sm:rounded-[1.75rem] sm:px-6 sm:py-14"
            >
              <p class="font-display text-[2rem] leading-tight text-slate-900 sm:text-3xl">
                Tidak ada artikel yang cocok
              </p>
              <p class="mx-auto mt-3 max-w-xl text-sm leading-6 text-slate-500">
                Ubah kata kunci pencarian, pilih author lain, atau reset filter untuk melihat lebih
                banyak artikel.
              </p>
            </div>

            <div
              v-else
              :class="
                view === 'card'
                  ? 'grid gap-3 sm:gap-5 md:grid-cols-2 2xl:grid-cols-3'
                  : 'flex flex-col gap-4'
              "
            >
              <ArticleCard
                v-for="article in filteredArticles"
                :key="article.url"
                :article="article"
                :view="view"
              />
            </div>
          </div>
        </section>
      </main>
    </div>
  </div>
</template>
