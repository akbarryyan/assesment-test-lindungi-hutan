<script setup lang="ts">
type ViewMode = "card" | "list";

defineProps<{
  search: string;
  author: string;
  sort: "newest" | "oldest";
  view: ViewMode;
  authors: string[];
  resultCount: number;
}>();

const emit = defineEmits<{
  "update:search": [value: string];
  "update:author": [value: string];
  "update:sort": [value: "newest" | "oldest"];
  "update:view": [value: ViewMode];
}>();
</script>

<template>
  <section class="controls-panel">
    <div class="controls-header">
      <div class="controls-copy">
        <p class="controls-eyebrow">Kontrol</p>
        <h3 class="controls-title">Atur tampilan sesuai cara kamu membaca</h3>
        <p class="controls-description">
          Semua pengaturan penting ada di sini. Cepat dicari, mudah diubah, dan enak dipakai.
        </p>
      </div>

      <div class="controls-stats">
        <span class="stat-pill">{{ resultCount }} hasil</span>
        <span class="stat-pill">{{ authors.length }} penulis</span>
      </div>
    </div>

    <div class="controls-grid">
      <label class="field field-search">
        <span class="field-label">Pencarian</span>
        <input
          :value="search"
          type="text"
          placeholder="Judul, penulis, atau sumber"
          class="field-input"
          @input="emit('update:search', ($event.target as HTMLInputElement).value)"
        />
      </label>

      <label class="field">
        <span class="field-label">Penulis</span>
        <select
          :value="author"
          class="field-input field-select"
          @change="emit('update:author', ($event.target as HTMLSelectElement).value)"
        >
          <option value="">Semua penulis</option>
          <option v-for="item in authors" :key="item" :value="item">{{ item }}</option>
        </select>
      </label>

      <label class="field">
        <span class="field-label">Urutan</span>
        <select
          :value="sort"
          class="field-input field-select"
          @change="
            emit('update:sort', ($event.target as HTMLSelectElement).value as 'newest' | 'oldest')
          "
        >
          <option value="newest">Terbaru dulu</option>
          <option value="oldest">Terlama dulu</option>
        </select>
      </label>

      <div class="field">
        <span class="field-label">Tampilan</span>
        <div class="segmented">
          <button
            type="button"
            class="segment-button"
            :class="{ 'segment-button-active': view === 'card' }"
            @click="emit('update:view', 'card')"
          >
            Kartu
          </button>
          <button
            type="button"
            class="segment-button"
            :class="{ 'segment-button-active': view === 'list' }"
            @click="emit('update:view', 'list')"
          >
            Daftar
          </button>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.controls-panel {
  border: 1px solid rgba(255, 255, 255, 0.72);
  border-radius: 30px;
  background:
    linear-gradient(180deg, rgba(255, 255, 255, 0.94), rgba(248, 250, 252, 0.92));
  box-shadow: 0 18px 50px rgba(15, 23, 42, 0.08);
  padding: 20px;
  backdrop-filter: blur(18px);
}

.controls-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: 20px;
  margin-bottom: 20px;
}

.controls-copy {
  max-width: 720px;
}

.controls-eyebrow {
  margin: 0;
  color: #5f7699;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.28em;
  text-transform: uppercase;
}

.controls-title {
  margin: 10px 0 0;
  color: #0f172a;
  font-size: 34px;
  line-height: 1.08;
}

.controls-description {
  margin: 12px 0 0;
  max-width: 620px;
  color: #64748b;
  font-size: 15px;
  line-height: 1.75;
}

.controls-stats {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.stat-pill {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 44px;
  padding: 0 18px;
  border: 1px solid #dbe2ea;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.92);
  color: #334155;
  font-size: 15px;
  font-weight: 600;
}

.controls-grid {
  display: grid;
  grid-template-columns: minmax(0, 1.35fr) minmax(0, 0.95fr) minmax(0, 0.8fr) minmax(0, 0.9fr);
  gap: 14px;
}

.field {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 16px;
  border: 1px solid #e2e8f0;
  border-radius: 24px;
  background: rgba(255, 255, 255, 0.9);
  box-shadow: 0 8px 20px rgba(15, 23, 42, 0.05);
}

.field-label {
  color: #64748b;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.22em;
  text-transform: uppercase;
}

.field-input {
  width: 100%;
  min-width: 0;
  height: 48px;
  border: 1px solid #dbe2ea;
  border-radius: 18px;
  background: #f8fafc;
  color: #0f172a;
  font-size: 15px;
  padding: 0 16px;
  outline: none;
  transition:
    border-color 0.2s ease,
    background-color 0.2s ease,
    box-shadow 0.2s ease;
}

.field-input:focus {
  border-color: #0f172a;
  background: #ffffff;
  box-shadow: 0 0 0 4px rgba(15, 23, 42, 0.05);
}

.field-input::placeholder {
  color: #94a3b8;
}

.field-select {
  appearance: none;
  background-image:
    linear-gradient(45deg, transparent 50%, #64748b 50%),
    linear-gradient(135deg, #64748b 50%, transparent 50%);
  background-position:
    calc(100% - 20px) 20px,
    calc(100% - 14px) 20px;
  background-size: 6px 6px, 6px 6px;
  background-repeat: no-repeat;
  padding-right: 40px;
}

.segmented {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 8px;
}

.segment-button {
  height: 48px;
  border: 1px solid #dbe2ea;
  border-radius: 18px;
  background: #f8fafc;
  color: #475569;
  font-size: 15px;
  font-weight: 700;
  cursor: pointer;
  transition:
    transform 0.16s ease,
    background-color 0.2s ease,
    border-color 0.2s ease,
    color 0.2s ease,
    box-shadow 0.2s ease;
}

.segment-button:hover {
  transform: translateY(-1px);
  border-color: #cbd5e1;
  background: #ffffff;
  color: #0f172a;
}

.segment-button-active {
  border-color: #0f172a;
  background: #0f172a;
  color: #ffffff;
  box-shadow: 0 8px 18px rgba(15, 23, 42, 0.18);
}

@media (max-width: 1279px) {
  .controls-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .field-search {
    grid-column: span 2;
  }
}

@media (max-width: 767px) {
  .controls-panel {
    padding: 18px;
    border-radius: 26px;
  }

  .controls-header {
    flex-direction: column;
    align-items: stretch;
    margin-bottom: 18px;
  }

  .controls-title {
    font-size: 29px;
  }

  .controls-description {
    font-size: 14px;
    line-height: 1.7;
  }

  .controls-grid {
    grid-template-columns: 1fr;
  }

  .field-search {
    grid-column: auto;
  }

  .field {
    padding: 14px;
    border-radius: 22px;
  }

  .segmented {
    grid-template-columns: 1fr 1fr;
  }
}
</style>
