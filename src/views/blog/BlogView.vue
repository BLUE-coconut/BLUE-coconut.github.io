<template>
  <div class="blog-page">
    <BlogCard v-if="featured" :post="featured" featured />
    <div class="archive-bar">
      <nav aria-label="文章分类" class="topics">
        <router-link to="/blog">全部文章</router-link>
        <router-link
          v-for="category in sortedCategories"
          :key="category.id"
          :to="`/blog/${category.id}`"
          >{{ category.name }}</router-link
        >
      </nav>
      <label class="search">
        <svg
          width="19"
          height="19"
          viewBox="0 0 20 20"
          fill="none"
          stroke="currentColor"
          stroke-width="1.6"
          aria-hidden="true"
        >
          <circle cx="8" cy="8" r="6.25" />
          <path d="m13 13 5 5" />
        </svg>
        <input
          type="search"
          aria-label="搜索文章"
          placeholder="搜索文章"
          :value="query"
          @input="search"
        />
      </label>
    </div>
    <section class="archive" aria-label="文章列表">
      <BlogCard v-for="post in list" :key="post.id" :post="post" />
    </section>
    <p v-if="!list.length && !featured" class="empty" role="status">
      没有找到匹配的文章。<router-link to="/blog">查看全部文章 →</router-link>
    </p>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { categories, getAllPostsSorted, getColumn, getPostsByCategory } from '@/blogs'
import BlogCard from './components/BlogCard.vue'
const props = defineProps<{ categoryId?: string }>()
const route = useRoute()
const router = useRouter()
const sortedCategories = [...categories].sort((a, b) => a.order - b.order)
const query = computed(() => String(route.query.q ?? ''))
function search(event: Event) {
  const q = (event.target as HTMLInputElement).value
  router.replace({ query: { ...route.query, q: q || undefined } })
}
const matches = computed(() => {
  const posts = props.categoryId ? getPostsByCategory(props.categoryId) : getAllPostsSorted()
  const term = query.value.trim().toLowerCase()
  return posts.filter((post) =>
    [post.title, post.description, getColumn(post), ...(post.tags ?? [])]
      .join(' ')
      .toLowerCase()
      .includes(term),
  )
})
const featured = computed(() =>
  !props.categoryId && !query.value.trim() ? matches.value[0] : undefined,
)
const list = computed(() => (featured.value ? matches.value.slice(1) : matches.value))
</script>

<style scoped>
.archive-bar,
.topics,
.search {
  display: flex;
  align-items: center;
}
.archive-bar {
  justify-content: space-between;
  gap: 16px;
  border-bottom: 1px solid var(--border);
}
.featured + .archive-bar {
  border-top: 1.5px solid var(--text-primary);
}
.topics {
  gap: clamp(18px, 2.6vw, 38px);
  flex-wrap: wrap;
}
.topics a {
  padding: 20px 0 17px;
  border-bottom: 3px solid transparent;
  color: var(--text-secondary);
  font-weight: 500;
}
.topics :is(a:hover, .router-link-exact-active) {
  color: var(--brand-primary);
  border-color: currentColor;
}
.topics .router-link-exact-active {
  font-weight: 650;
}
.search {
  gap: 10px;
  color: var(--text-secondary);
  border-bottom: 1px solid var(--border);
  padding: 5px 0;
}
.search:focus-within {
  border-color: var(--brand-primary);
}
.search:focus-within {
  box-shadow: 0 1px var(--brand-primary);
}
.search input {
  background: none;
  color: var(--text-primary);
  border: 0;
  width: 136px;
  outline: none;
  padding: 0;
  font-size: 15px;
}
.archive {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  column-gap: 6%;
}
.archive .entry {
  position: relative;
  border-bottom: 1px solid var(--border);
}
.archive .entry:nth-child(odd)::after {
  content: '';
  position: absolute;
  top: 32px;
  bottom: 32px;
  right: -6.38%;
  border-right: 1px solid var(--border);
}
.empty {
  padding: 64px 0;
  text-align: center;
}
@media (max-width: 1050px) {
  .topics {
    gap: 0 18px;
    font-size: 15px;
  }
  .search input {
    width: 105px;
  }
}
@media (max-width: 900px) {
  .archive {
    grid-template-columns: 1fr;
  }
  .archive .entry:nth-child(odd)::after {
    display: none;
  }
  .archive-bar {
    align-items: stretch;
    flex-direction: column;
    gap: 10px;
    padding: 12px 0;
  }
  .topics a {
    padding: 7px 0 4px;
  }
  .search {
    border-bottom: 0;
  }
  .search input {
    flex: 1;
    font-size: 16px;
  }
}
</style>
