<template>
  <div class="app-layout">
    <AppHeader />
    <main class="main-content">
      <router-view />
    </main>
  </div>
</template>

<script setup lang="ts">
import AppHeader from './AppHeader.vue'
</script>

<style scoped>
.app-layout {
  min-height: 100vh;
  min-height: 100svh;
  display: flex;
  flex-direction: column;
}

.main-content {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-start;
  width: 100%;
  min-width: 0;
  padding: 24px var(--page-gutter) 32px;
  margin: 0;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .main-content {
    justify-content: flex-start;
    padding: 16px var(--page-gutter) 24px;
  }
}
</style>
