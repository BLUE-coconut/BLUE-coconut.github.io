<template>
  <div class="page-shell">
    <header class="page-heading">
      <h1 class="page-title">Selected <em>Projects</em></h1>
      <span class="period">2023 — 2025</span>
    </header>
    <div class="projects-grid">
      <article v-for="(project, i) in projects" :key="project.id" class="project">
        <div class="project-info">
          <div class="metadata">
            <span class="section-number">{{ String(i + 1).padStart(2, '0') }}</span>
            {{ project.time }}
          </div>
          <h2>{{ project.title }}</h2>
          <p>{{ project.description }}</p>
          <a v-if="project.url" :href="project.url" target="_blank" rel="noopener noreferrer">
            View code ↗
          </a>
        </div>
        <button type="button" @click="viewer?.open(i)" :aria-label="'放大查看 ' + project.title">
          <img :src="project.coverImage" :alt="project.title" />
        </button>
      </article>
    </div>
    <ImageViewer ref="viewer" :images="images" />
  </div>
</template>
<script setup lang="ts">
import { ref } from 'vue'
import ImageViewer from '@/components/ImageViewer.vue'
const viewer = ref<InstanceType<typeof ImageViewer>>()
const projects = [
  {
    id: 2,
    title: '三模态Few-shot图像分割的交互式特征融合与匹配网络',
    description:
      '构建了新型交互式特征融合与匹配网络，并提出两个新模块，在VDT-2048-5i数据集上取得SOTA效果。',
    coverImage: '/images/project/3.png',
    time: '2023年11月 - 2024年8月',
    url: 'https://github.com/BLUE-coconut/Fewshot-VDT',
  },
  {
    id: 3,
    title: 'Linker - 星星连连看',
    description:
      '基于图像特征匹配与自研算法绘制星座图，纪念宠物，负责前端web开发，基于 Vue 2 框架。',
    coverImage: '/images/project/2.png',
    time: '2024年6月 - 2025年7月',
  },
  {
    id: 4,
    title: 'Plantmon - 植物宝可梦',
    description: '获得Adventure-X黑客松赛道二等奖*1、三等奖*1，负责战斗模块的实现与部分前端开发。',
    coverImage: '/images/project/4.png',
    time: '2025年7月',
  },
]

const images = projects.map(({ title, coverImage }) => ({ alt: title, src: coverImage }))
</script>

<style scoped>
.period {
  font: italic 23px var(--journal-serif);
  color: var(--brand-primary-dark);
}
.projects-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 32px 6%;
}
.project {
  display: flex;
  flex-direction: column-reverse;
  justify-content: flex-end;
  gap: 24px;
  position: relative;
}
.project:first-child {
  grid-column: 1/-1;
  display: grid;
  align-items: center;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  gap: 6%;
  padding-bottom: 32px;
  border-bottom: 1px solid var(--border);
}
.project:nth-child(even)::after {
  content: '';
  position: absolute;
  inset: 0 -6.38% 0 auto;
  border-right: 1px solid var(--border);
}
.metadata {
  display: flex;
  align-items: center;
  gap: 16px;
  color: var(--text-secondary);
  font-size: 14px;
}
.section-number {
  font-size: 25px;
}
h2 {
  font: bold clamp(25px, 2.35vw, 32px) / 1.42 var(--journal-serif);
  text-wrap: balance;
  margin: 10px 0 14px;
}
.project:first-child h2 {
  font-size: clamp(29px, 2.9vw, 40px);
}
p {
  color: var(--text-secondary);
  line-height: 1.85;
}
.project a {
  display: inline-block;
  font-weight: 600;
  margin-top: 20px;
}
.project a:hover {
  text-decoration: underline;
  text-underline-offset: 5px;
}
button {
  cursor: zoom-in;
  position: relative;
  width: 100%;
  border: 1px solid var(--border);
  background: white;
  padding: 0;
  aspect-ratio: 2/1;
}
button:hover {
  border-color: var(--brand-primary);
}
button img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: contain;
}
@media (max-width: 760px) {
  .projects-grid {
    grid-template-columns: 1fr;
    gap: 24px;
  }
  .project:nth-child(even)::after {
    display: none;
  }
  .project,
  .project:first-child {
    display: flex;
    flex-direction: column-reverse;
    align-items: stretch;
    gap: 16px;
  }
  .project:not(:last-child) {
    padding-bottom: 24px;
    border-bottom: 1px solid var(--border);
  }
  .project:first-child h2 {
    font-size: 25px;
  }
  .period {
    font-size: 18px;
  }
  .page-title {
    font-size: min(9.5vw, 48px);
  }
}
</style>
