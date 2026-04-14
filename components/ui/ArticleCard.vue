<script setup lang="ts">
import { computed } from "vue";
import type { ArticleItem } from "../../composables/useArticles";

const props = defineProps<{
  article: ArticleItem;
  view: "card" | "list";
}>();

const formattedDate = computed(() =>
  new Intl.DateTimeFormat("id-ID", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(new Date(props.article.publishedAt)),
);

const excerpt = computed(
  () =>
    props.article.description ||
    props.article.content ||
    "Buka artikel untuk melihat isi lengkapnya.",
);

const openArticle = () => {
  if (typeof window !== "undefined" && props.article.url) {
    window.open(props.article.url, "_blank", "noopener,noreferrer");
  }
};
</script>

<template>
  <article
    class="article-card"
    :class="view === 'list' ? 'article-card-list' : ''"
    role="link"
    tabindex="0"
    @click="openArticle"
    @keydown.enter.prevent="openArticle"
    @keydown.space.prevent="openArticle"
  >
    <div v-if="view === 'card'" class="article-media">
      <img
        v-if="article.urlToImage"
        :src="article.urlToImage"
        :alt="article.title"
        class="article-image"
      />
      <div v-else class="article-fallback">
        <span class="article-fallback-name">
          {{ article.source?.name || "Ruang Berita" }}
        </span>
      </div>

      <div class="article-overlay" />

      <div class="article-topline">
        <div class="article-badges">
          <span class="source-pill">{{ article.source?.name || "Berita" }}</span>
          <span class="hint-pill">Klik untuk baca</span>
        </div>
      </div>

      <div class="article-meta-on-image">
        <span>{{ article.author }}</span>
        <span>{{ formattedDate }}</span>
      </div>
    </div>

    <div class="article-body">
      <div v-if="view === 'list'" class="article-list-media">
        <img
          v-if="article.urlToImage"
          :src="article.urlToImage"
          :alt="article.title"
          class="article-list-image"
        />
        <div v-else class="article-list-fallback">
          <span class="article-fallback-name">
            {{ article.source?.name || "Ruang Berita" }}
          </span>
        </div>
      </div>

      <div class="article-content">
        <div class="article-meta">
          <span>{{ article.source?.name || "Berita" }}</span>
          <span class="meta-dot" />
          <span>{{ formattedDate }}</span>
        </div>

        <h3 class="article-title">{{ article.title }}</h3>

        <p class="article-excerpt">{{ excerpt }}</p>

        <div class="article-footer">
          <div class="article-author">{{ article.author }}</div>

          <button
            type="button"
            class="read-button"
            @click.stop="openArticle"
          >
            Baca artikel
          </button>
        </div>
      </div>
    </div>
  </article>
</template>

<style scoped>
.article-card {
  overflow: hidden;
  border: 1px solid rgba(255, 255, 255, 0.72);
  border-radius: 30px;
  background:
    linear-gradient(180deg, rgba(255, 255, 255, 0.96), rgba(248, 250, 252, 0.92));
  box-shadow: 0 18px 50px rgba(15, 23, 42, 0.08);
  backdrop-filter: blur(18px);
  transition:
    transform 0.22s ease,
    box-shadow 0.22s ease,
    border-color 0.22s ease,
    outline-color 0.22s ease;
  cursor: pointer;
  outline: 2px solid transparent;
  outline-offset: 0;
}

.article-card:hover {
  transform: translateY(-4px);
  border-color: rgba(203, 213, 225, 0.92);
  box-shadow: 0 24px 65px rgba(15, 23, 42, 0.12);
}

.article-card:focus-visible {
  outline-color: rgba(15, 23, 42, 0.18);
}

.article-media {
  position: relative;
  height: 230px;
  overflow: hidden;
  background: linear-gradient(135deg, #dbeafe, #fde68a);
}

.article-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.45s ease;
}

.article-card:hover .article-image {
  transform: scale(1.05);
}

.article-fallback,
.article-list-fallback {
  display: flex;
  align-items: end;
  justify-content: flex-start;
  width: 100%;
  height: 100%;
  padding: 22px;
  background:
    radial-gradient(circle at top, rgba(255, 255, 255, 0.95), rgba(255, 255, 255, 0) 40%),
    linear-gradient(135deg, #082f49, #0f766e, #f59e0b);
}

.article-list-fallback {
  align-items: center;
  justify-content: center;
  text-align: center;
}

.article-fallback-name {
  color: rgba(255, 255, 255, 0.92);
  font-size: 28px;
  line-height: 1.05;
}

.article-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, rgba(15, 23, 42, 0.02), rgba(15, 23, 42, 0.72));
}

.article-topline {
  position: absolute;
  top: 16px;
  left: 16px;
  right: 16px;
}

.article-badges {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}

.source-pill {
  display: inline-flex;
  align-items: center;
  min-height: 34px;
  padding: 0 12px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.92);
  color: #0f172a;
  font-size: 12px;
  font-weight: 700;
}

.hint-pill {
  display: inline-flex;
  align-items: center;
  min-height: 34px;
  padding: 0 12px;
  border-radius: 999px;
  background: rgba(15, 23, 42, 0.7);
  color: rgba(255, 255, 255, 0.92);
  font-size: 12px;
  font-weight: 700;
  opacity: 0;
  transform: translateY(-4px);
  transition:
    opacity 0.2s ease,
    transform 0.2s ease;
}

.article-card:hover .hint-pill,
.article-card:focus-visible .hint-pill {
  opacity: 1;
  transform: translateY(0);
}

.article-meta-on-image {
  position: absolute;
  right: 18px;
  bottom: 18px;
  left: 18px;
  display: flex;
  justify-content: space-between;
  gap: 12px;
  color: rgba(255, 255, 255, 0.92);
  font-size: 12px;
  font-weight: 500;
}

.article-body {
  display: grid;
  gap: 0;
}

.article-card-list .article-body {
  grid-template-columns: 240px minmax(0, 1fr);
  align-items: stretch;
}

.article-list-media {
  min-height: 100%;
  background: linear-gradient(135deg, #dbeafe, #fde68a);
}

.article-list-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.article-content {
  padding: 22px;
}

.article-meta {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
  color: #64748b;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.18em;
  text-transform: uppercase;
}

.meta-dot {
  width: 4px;
  height: 4px;
  border-radius: 999px;
  background: #cbd5e1;
}

.article-title {
  margin: 14px 0 0;
  color: #0f172a;
  font-size: 30px;
  line-height: 1.14;
}

.article-excerpt {
  display: -webkit-box;
  margin: 14px 0 0;
  overflow: hidden;
  color: #64748b;
  font-size: 14px;
  line-height: 1.75;
  line-clamp: 3;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
}

.article-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  margin-top: 20px;
}

.article-author {
  color: #475569;
  font-size: 14px;
  font-weight: 600;
}

.read-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 46px;
  padding: 0 18px;
  border: 1px solid #0f172a;
  border-radius: 16px;
  background: #0f172a;
  color: #ffffff;
  font-size: 14px;
  font-weight: 700;
  text-decoration: none;
  box-shadow: 0 10px 20px rgba(15, 23, 42, 0.14);
  transition:
    transform 0.18s ease,
    background-color 0.2s ease,
    border-color 0.2s ease,
    box-shadow 0.2s ease;
}

.read-button:hover {
  transform: translateY(-1px);
  background: #0f2547;
  border-color: #0f2547;
  box-shadow: 0 14px 24px rgba(15, 23, 42, 0.18);
}

@media (max-width: 767px) {
  .article-card {
    border-radius: 26px;
  }

  .article-media {
    height: 210px;
  }

  .article-card-list .article-body {
    grid-template-columns: 1fr;
  }

  .article-list-media {
    min-height: 210px;
  }

  .article-content {
    padding: 18px;
  }

  .article-title {
    font-size: 24px;
  }

  .article-footer {
    flex-direction: column;
    align-items: flex-start;
  }

  .article-meta-on-image {
    flex-direction: column;
    align-items: flex-start;
  }

  .article-badges {
    align-items: flex-start;
    flex-direction: column;
  }

  .hint-pill {
    opacity: 1;
    transform: none;
  }
}
</style>
