<template>
  <nav v-if="toc.length > 0" class="toc">
    <h4 class="toc__title">文章目录</h4>
    <ul class="toc__list">
      <li
        v-for="item in toc"
        :key="item.id"
        :class="['toc__item', `toc__item--h${item.level}`, { active: item.id === activeId }]"
      >
        <a
          class="toc__link"
          :aria-current="item.id === activeId ? 'location' : undefined"
          :href="`#${item.id}`"
          @click.prevent="scrollTo(item.id)"
        >
          {{ item.text }}
        </a>
      </li>
    </ul>
  </nav>
</template>

<script setup lang="ts">
import type { TocItem } from '@/blogs/types'

defineProps<{
  toc: TocItem[]
  activeId: string
}>()

const emit = defineEmits<{
  (e: 'navigate', id: string): void
}>()

function scrollTo(id: string) {
  emit('navigate', id)
}
</script>

<style scoped>
.toc {
  font-size: 0.875rem;
  line-height: 1.5;
}
.toc__title {
  color: var(--text-secondary);
  font-size: 0.875rem;
  font-weight: 600;
  margin-bottom: 12px;
}
.toc__list {
  list-style: none;
  padding: 0;
  margin: 0;
  border-left: 1px solid var(--border);
}
.toc__link {
  display: block;
  padding: 8px 0 8px 14px;
  margin-left: -1px;
  border-left: 2px solid transparent;
  color: var(--text-secondary);
  overflow-wrap: anywhere;
}
.toc__link:hover {
  color: var(--brand-primary);
}
.toc__item.active > .toc__link {
  border-left-color: var(--brand-primary);
  color: var(--brand-primary-dark);
  font-weight: 600;
  background: var(--brand-primary-hover-bg);
}
.toc__item--h3 .toc__link {
  padding-left: 26px;
  font-size: 0.8125rem;
}
@media (max-width: 1024px) {
  .toc__link {
    padding-block: 12px;
  }
}
</style>
