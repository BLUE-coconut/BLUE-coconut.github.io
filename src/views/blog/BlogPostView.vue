<template>
  <div class="blog-page">
    <p v-if="loading">正在加载文章…</p>
    <BlogPostNotFound v-else-if="!postMeta" />
    <p v-else-if="error">{{ error }} <router-link to="/blog">返回博客 →</router-link></p>
    <template v-else>
      <ReadingProgress :key="postId" :target="articleRef" />
      <div class="post-nav">
        <PostBreadcrumb :category-id="categoryId" />
        <span v-if="postMeta.issue" class="issue">No. {{ postMeta.issue }}</span>
      </div>
      <div class="post-layout">
        <article ref="articleRef">
          <header class="post-head">
            <JournalTitle :post="postMeta" />
            <div class="post-meta">
              <time :datetime="postMeta.updateTime">{{
                postMeta.updateTime.replace(/-/g, '.')
              }}</time>
              <span v-if="postMeta.readTime">{{ postMeta.readTime }}</span>
            </div>
          </header>
          <details v-if="toc.length" ref="mobileMenu" class="mobile-toc">
            <summary>文章目录</summary>
            <TableOfContents :toc="toc" :active-id="activeId" @navigate="navigate" />
          </details>
          <div class="post-content" v-html="bodyHtml" />
          <footer class="post-foot">
            <span class="column-tag">{{ getColumn(postMeta) }}</span>
            <button type="button" @click="backToTop">回到顶部 ↑</button>
          </footer>
          <nav class="pager" aria-label="同分类文章">
            <router-link v-if="adjacent.prev" :to="`/blog/${categoryId}/${adjacent.prev.id}`">
              <small>← 上一篇</small>{{ adjacent.prev.title }}
            </router-link>
            <router-link
              v-if="adjacent.next"
              class="next"
              :to="`/blog/${categoryId}/${adjacent.next.id}`"
            >
              <small>下一篇 →</small>{{ adjacent.next.title }}
            </router-link>
          </nav>
        </article>
        <aside v-if="toc.length" class="desktop-toc">
          <TableOfContents :toc="toc" :active-id="activeId" @navigate="navigate" />
        </aside>
      </div>
    </template>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, toRef, watch } from 'vue'
import { useRouter } from 'vue-router'
import { useBlogPost } from '@/composables/useBlogPost'
import { useScrollspy } from '@/composables/useScrollspy'
import { getColumn, getAdjacentPosts } from '@/blogs'
import TableOfContents from './components/TableOfContents.vue'
import ReadingProgress from './components/ReadingProgress.vue'
import PostBreadcrumb from './components/PostBreadcrumb.vue'
import JournalTitle from './components/JournalTitle.vue'
import BlogPostNotFound from './BlogPostNotFound.vue'
import '@/blogs/styles/content.css'

const props = defineProps<{ categoryId: string; postId: string }>()
const router = useRouter()
const articleRef = ref<HTMLElement | null>(null)
const mobileMenu = ref<HTMLDetailsElement | null>(null)
const { postMeta, bodyHtml, toc, loading, error } = useBlogPost(
  toRef(props, 'categoryId'),
  toRef(props, 'postId'),
)
const adjacent = computed(() => getAdjacentPosts(props.categoryId, props.postId))
watch(
  postMeta,
  (post, _, onCleanup) => {
    if (!post) return
    const originalTitle = document.title
    document.title = post.title + ' · Blue AI应用思考笔记'
    if (mobileMenu.value) mobileMenu.value.open = false
    onCleanup(() => {
      document.title = originalTitle
    })
  },
  { immediate: true },
)
const activeId = ref('')
useScrollspy(articleRef, toc, activeId)

function navigate(id: string) {
  if (mobileMenu.value) mobileMenu.value.open = false
  router.replace({ hash: '#' + id })
}
function backToTop() {
  router.replace({ hash: '' })
  window.scrollTo({
    top: 0,
    behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
  })
}
</script>

<style scoped>
.post-nav,
.post-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.post-nav .breadcrumb {
  margin: 0;
}
.issue {
  font: italic 22px var(--journal-serif);
  color: var(--brand-primary);
}
.post-layout {
  display: grid;
  grid-template-columns: minmax(0, var(--article-max-width)) minmax(220px, 1fr);
  gap: 7%;
  margin: 36px 0;
}
article {
  min-width: 0;
}
.post-head {
  border-bottom: 1px solid var(--border);
  padding-bottom: 24px;
  margin-bottom: 30px;
}
.post-meta {
  margin-top: 20px;
}
.desktop-toc {
  position: sticky;
  top: 28px;
  align-self: start;
  max-height: calc(100vh - 56px);
  overflow: auto;
}
.mobile-toc {
  display: none;
}
.post-foot {
  border-top: 1.5px solid var(--text-primary);
  margin-top: 48px;
  padding: 18px 0;
}
.post-foot button {
  font-size: 14px;
  color: var(--brand-primary);
  border: 0;
  background: none;
  padding: 6px 0;
}
.pager {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 28px;
  border-top: 1px solid var(--border);
  padding-top: 24px;
}
.pager a {
  font: bold 19px/1.5 var(--journal-serif);
}
.pager small {
  display: block;
  font: 14px var(--font-body);
  color: var(--text-secondary);
  margin-bottom: 6px;
}
.next {
  grid-column: 2;
  text-align: right;
}
@media (max-width: 960px) {
  .desktop-toc {
    display: none;
  }
  .post-layout,
  .post-nav {
    display: block;
    max-width: var(--article-max-width);
    margin: 18px auto;
  }
  .post-nav {
    display: flex;
    margin-top: 0;
  }
  .post-head {
    padding-bottom: 16px;
    margin-bottom: 0;
  }
  .mobile-toc {
    display: block;
    border-bottom: 1px solid var(--border);
    margin-bottom: 24px;
  }
  .mobile-toc :deep(.toc__title) {
    display: none;
  }
  .mobile-toc summary {
    cursor: pointer;
    padding-block: 12px;
    font-size: 14px;
    color: var(--brand-primary);
  }
  .pager a {
    font-size: 16px;
  }
}
</style>
