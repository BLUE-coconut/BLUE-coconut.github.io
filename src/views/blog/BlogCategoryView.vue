<template>
  <BlogView :category-id="categoryId" />
</template>

<script setup lang="ts">
import BlogView from './BlogView.vue'
defineProps<{ categoryId: string }>()
</script>
