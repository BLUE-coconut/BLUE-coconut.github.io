<template>
  <nav class="breadcrumb" aria-label="breadcrumb">
    <router-link to="/blog" class="breadcrumb__link">Blogs</router-link>
    <span class="breadcrumb__sep">/</span>
    <router-link v-if="category" :to="`/blog/${category.id}`" class="breadcrumb__link">
      {{ category.name }}
    </router-link>
    <span v-if="postTitle" class="breadcrumb__sep">/</span>
    <span v-if="postTitle" class="breadcrumb__current">{{ postTitle }}</span>
  </nav>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { getCategory } from '@/blogs'

const props = defineProps<{
  categoryId: string
  postTitle?: string
}>()

const category = computed(() => getCategory(props.categoryId))
</script>

<style scoped>
.breadcrumb {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 6px 10px;
  margin-bottom: 24px;
  font-size: 0.875rem;
}
.breadcrumb__link {
  padding-block: 4px;
  color: var(--text-secondary);
}
.breadcrumb__link:hover {
  color: var(--brand-primary);
  text-decoration: underline;
}
.breadcrumb__sep {
  color: var(--text-muted);
}
.breadcrumb__current {
  color: var(--text-primary);
  overflow-wrap: anywhere;
}
</style>
