<template>
  <router-link class="entry" :class="{ featured }" :to="`/blog/${post.categoryId}/${post.id}`">
    <div class="post-meta">
      <strong v-if="featured">最新文章</strong>
      <time :datetime="post.updateTime">{{ post.updateTime.replace(/-/g, '.') }}</time>
      <span v-if="post.readTime">{{ post.readTime }}</span>
    </div>
    <JournalTitle v-if="featured" :post="post" />
    <h2 v-else>{{ post.title }}</h2>
    <p>{{ post.description }}</p>
    <div class="entry-foot">
      <span class="column-tag">{{ getColumn(post) }}</span>
      <span class="read"
        ><template v-if="featured">阅读全文</template
        ><svg width="24" height="16" viewBox="0 0 24 16" aria-hidden="true">
          <path
            d="M1 8H22M15 1l7 7-7 7"
            fill="none"
            stroke="currentColor"
            stroke-width="1.6"
          /></svg
      ></span>
    </div>
    <div
      v-if="post.illustration != null"
      class="art spot"
      :style="{
        backgroundPosition: `${((post.illustration % 4) * 100) / 3}% ${Math.floor(post.illustration / 4) * 50}%`,
      }"
      aria-hidden="true"
    />
    <img v-else-if="post.coverImage" class="art" :src="post.coverImage" alt="" />
  </router-link>
</template>
<script setup lang="ts">
import type { BlogPost } from '@/blogs/types'
import { getColumn } from '@/blogs'
import JournalTitle from './JournalTitle.vue'
defineProps<{ post: BlogPost; featured?: boolean }>()
</script>
<style scoped>
.entry {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 26%;
  grid-template-rows: auto auto 1fr auto;
  align-content: center;
  column-gap: 4%;
  row-gap: 10px;
  color: var(--text-primary);
  padding-block: 32px;
}
.entry > :not(.art) {
  grid-column: 1;
}
.art {
  grid-column: 2;
  grid-row: 1/4;
  width: 100%;
  align-self: center;
  mix-blend-mode: multiply;
}
.spot {
  background: url('/images/blog/illustrations.webp') no-repeat;
  background-size: 400% 300%;
  aspect-ratio: 1;
}
.entry h2 {
  font: bold clamp(23px, 2vw, 28px) / 1.38 var(--journal-serif);
  text-wrap: balance;
}
.entry p {
  overflow-wrap: anywhere;
  font-size: 15px;
  line-height: 1.8;
  color: var(--text-secondary);
}
.entry .entry-foot {
  grid-column: 1/-1;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
  margin-top: 14px;
}
.read {
  color: var(--brand-primary);
  display: inline-flex;
  align-items: center;
  gap: 12px;
  font-weight: 600;
}
.read svg {
  transition: transform 0.18s;
}
.entry:hover .read svg {
  transform: translateX(4px);
}
.entry:hover :is(h1, h2) {
  color: var(--brand-primary-dark);
}
.featured {
  grid-template-columns: minmax(0, 1.07fr) minmax(0, 1fr);
  grid-template-rows: auto auto auto auto;
  padding-block: 24px 44px;
  row-gap: 20px;
}
.featured .art {
  grid-row: 1/-1;
  max-height: 390px;
  object-fit: contain;
}
.featured .entry-foot {
  grid-column: 1;
}
.featured p {
  font-size: 17px;
  line-height: 1.88;
  max-width: 31em;
}
.post-meta strong {
  display: flex;
  align-items: center;
  gap: 12px;
  letter-spacing: 0.1em;
  color: var(--brand-primary);
  margin-right: 6px;
}
.post-meta strong::before {
  content: '';
  width: 30px;
  height: 2px;
  background: currentColor;
}
@media (max-width: 960px) {
  .featured {
    row-gap: 14px;
    padding-block: 12px 32px;
  }
  .featured p {
    font-size: 16px;
  }
}
@media (max-width: 760px) {
  .entry {
    padding-block: 24px;
  }
  .featured {
    display: flex;
    flex-direction: column;
    padding-block: 8px 26px;
  }
  .featured .art {
    order: 1;
    max-height: 230px;
  }
  .featured p {
    order: 2;
    max-width: none;
  }
  .featured .entry-foot {
    order: 3;
    margin-top: 3px;
  }
  .featured .spot {
    width: 45%;
  }
  .read {
    font-size: 14px;
    gap: 6px;
  }
  .entry h2 {
    font-size: clamp(20px, 5.2vw, 24px);
  }
  .entry:not(.featured) p {
    grid-column: 1/-1;
  }
  .entry:not(.featured) .art {
    grid-row: 1/3;
  }
  .entry .entry-foot {
    margin-top: 4px;
  }
  .post-meta {
    font-size: 13px;
    gap: 8px;
  }
}
</style>
