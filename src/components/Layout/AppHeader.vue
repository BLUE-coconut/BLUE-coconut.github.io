<template>
  <header class="journal-header">
    <router-link class="journal-brand" :to="isActive('/blog') ? '/blog' : '/'">
      <span>Blue</span>{{ isActive('/blog') ? 'AI应用思考笔记' : '个人网站' }}
    </router-link>
    <nav aria-label="Main navigation" class="tabs-container">
      <router-link
        v-for="item in navigation"
        :key="item.path"
        :to="item.path"
        :class="{ active: isActive(item.path) }"
        :aria-current="isActive(item.path) ? 'page' : undefined"
        >{{ item.label }}</router-link
      >
    </nav>
  </header>
</template>

<script setup lang="ts">
import { useRoute } from 'vue-router'

const route = useRoute()
const navigation = [
  { path: '/', label: 'Home' },
  { path: '/biography', label: 'Resume' },
  { path: '/project', label: 'Projects' },
  { path: '/blog', label: 'Blogs' },
  { path: '/album', label: 'Album' },
]
const isActive = (path: string) =>
  path === '/' ? route.path === '/' : route.path === path || route.path.startsWith(path + '/')
</script>

<style scoped>
.journal-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: min(var(--journal-width), 100% - 2 * var(--page-gutter));
  margin: 0 auto;
  padding: 18px 0;
  background: transparent;
  border-bottom: 2px solid var(--text-primary);
}
.journal-brand {
  display: inline-flex;
  align-items: center;
  gap: 14px;
  color: var(--text-primary);
  font: bold 20px var(--journal-serif);
  letter-spacing: 0.045em;
}
.journal-brand span {
  font:
    34px/1.45 Pacifico,
    cursive;
  color: var(--brand-primary);
  letter-spacing: 0;
}
.journal-header .tabs-container {
  display: flex;
  gap: clamp(18px, 3vw, 42px);
}
.journal-header .tabs-container a {
  display: grid;
  place-items: center;
  font-weight: 500;
  min-height: 36px;
  border-radius: 0;
  color: var(--text-primary);
  border-bottom: 2px solid transparent;
  background: none;
}
.journal-header .tabs-container :is(.active, a:hover) {
  color: var(--brand-primary);
  border-color: currentColor;
}
@media (max-width: 760px) {
  .journal-header {
    flex-direction: column;
    gap: 6px;
    padding: 10px 0 6px;
  }
  .journal-brand {
    font-size: 18px;
  }
  .journal-brand span {
    font-size: 28px;
  }
  .journal-header .tabs-container {
    width: 100%;
    justify-content: space-between;
    gap: 5px;
  }
  .journal-header .tabs-container a {
    flex: none;
    font-size: 14px;
  }
}
</style>
