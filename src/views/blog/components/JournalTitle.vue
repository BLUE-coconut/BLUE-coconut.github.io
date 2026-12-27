<template>
  <h1 class="journal-title">
    <template v-if="post.highlight && parts.length === 2"
      ><span>{{ parts[0] }}</span
      ><em :class="{ 'before-han': /^\p{Script=Han}/u.test(parts[1] ?? '') }">{{
        post.highlight
      }}</em
      >{{ parts[1] }}</template
    >
    <template v-else>{{ post.title }}</template>
  </h1>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { BlogPost } from '@/blogs/types'
const props = defineProps<{ post: BlogPost }>()
const parts = computed(() => props.post.title.split(props.post.highlight ?? ''))
</script>

<style scoped>
.journal-title {
  font-family: var(--journal-serif);
  font-size: clamp(32px, 4vw, 54px);
  line-height: 1.34;
  font-weight: 700;
  text-wrap: balance;
  overflow-wrap: anywhere;
}
.journal-title span {
  display: block;
  font-size: 0.84em;
}
.journal-title em {
  color: var(--brand-primary);
  font-size: 1.32em;
  line-height: 1.24;
  letter-spacing: -0.035em;
}
.journal-title em.before-han {
  margin-inline-end: 0.1em;
}
@media (max-width: 600px) {
  .journal-title {
    font-size: min(8.35vw, calc((100vw - 36px) / 11));
  }
  .journal-title span {
    font-size: 0.9em;
  }
}
</style>
