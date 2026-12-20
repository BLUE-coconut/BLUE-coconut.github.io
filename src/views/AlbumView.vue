<template>
  <section class="page-shell album-page" aria-label="Album">
    <header class="page-heading">
      <h1 class="page-title">Photo <em>Album</em></h1>
      <div v-if="images.length > 1" class="controls">
        <span class="count"
          ><span class="section-number">{{ String(active + 1).padStart(2, '0') }}</span> /
          {{ String(images.length).padStart(2, '0') }}</span
        >
        <button aria-label="Previous photograph" @click="move(-1)">←</button>
        <button :aria-label="paused ? 'Play slideshow' : 'Pause slideshow'" @click="togglePlayback">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
            <path v-if="paused" d="M3 1L15 8 3 15Z" />
            <path v-else d="M3 1H6V15H3ZM10 1H13V15H10Z" />
          </svg>
        </button>
        <button aria-label="Next photograph" @click="move(1)">→</button>
      </div>
    </header>
    <div
      ref="albumContainer"
      class="album-container"
      tabindex="0"
      role="region"
      aria-label="Photo gallery"
      @touchmove.passive="beginSwipe"
      @wheel.passive="onWheel"
      @scroll.passive="trackSwipe"
      @keydown.left.prevent="move(-1)"
      @keydown.right.prevent="move(1)"
    >
      <button
        v-for="(image, index) in images"
        :key="image.src"
        class="photograph"
        :aria-label="'Enlarge ' + image.alt"
        :class="{ selected: index === active }"
        @focus="focusPhoto(index, $event)"
        @click="preview(index)"
      >
        <img
          :src="image.src"
          :alt="image.alt"
          decoding="async"
          @load="onSettled()"
          @error="onSettled(true)"
        />
      </button>
    </div>
    <div v-if="images.length" class="filmstrip">
      <button
        v-for="(image, index) in images"
        :key="image.src"
        :aria-label="'Show ' + image.alt"
        :aria-current="index === active ? 'true' : undefined"
        @click="show(index)"
      >
        <img :src="image.src" alt="" />
      </button>
    </div>
    <ImageViewer ref="viewer" :images="images" @close="show" />
    <p class="album-status" role="status">
      <template v-if="loaded < images.length"
        >Loading photos ({{ loaded }}/{{ images.length }})</template
      >
      <template v-else-if="failed">Some photos could not be loaded.</template>
      <template v-else-if="!images.length">No photos yet.</template>
    </p>
  </section>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted, watch } from 'vue'

import ImageViewer from '@/components/ImageViewer.vue'
const viewer = ref<InstanceType<typeof ImageViewer>>()
const active = ref(0)
const imageModules = import.meta.glob('/public/images/album/*.{png,jpg,jpeg,gif,webp}', {
  eager: true,
})
const images = Object.keys(imageModules)
  .map((path) => path.split('/').pop()!)
  .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
  .map((file, i) => ({ src: '/images/album/' + file, alt: 'Travel photograph ' + (i + 1) }))
const albumContainer = ref<HTMLElement>()
const loaded = ref(0)
const failed = ref(0)
const paused = ref(false)
const hidden = ref(document.hidden)
let timer: number | undefined
let swiping = false
let targets: number[] = []
let resizeObserver: ResizeObserver | undefined
let motionPreference: MediaQueryList | undefined

function updateBounds() {
  const rail = albumContainer.value
  if (!rail || !rail.clientWidth) return
  const photos = Array.from(rail.querySelectorAll<HTMLElement>('.photograph'))
  const first = photos[0],
    last = photos[photos.length - 1]
  if (!first || !last) return
  // 首尾也留出半个视口的空间，使不同宽度的照片都能准确居中。
  const width = rail.clientWidth
  first.style.marginInlineStart = (width - first.offsetWidth) / 2 + 'px'
  last.style.marginInlineEnd = (width - last.offsetWidth) / 2 + 'px'
  targets = photos.map((photo) => photo.offsetLeft + (photo.offsetWidth - width) / 2)
  rail.scrollLeft = targets[active.value] ?? 0
}
function onSettled(error = false) {
  loaded.value++
  if (error) failed.value++
  updateBounds()
}
function preview(index: number) {
  paused.value = true
  viewer.value?.open(index)
}
function beginSwipe() {
  swiping = true
  paused.value = true
}
function onWheel(event: WheelEvent) {
  if (event.deltaX || event.shiftKey) beginSwipe()
}
function trackSwipe() {
  const rail = albumContainer.value
  if (!swiping || !rail || !targets.length) return
  active.value = targets.reduce(
    (best, t, i) =>
      Math.abs(t - rail.scrollLeft) < Math.abs(targets[best]! - rail.scrollLeft) ? i : best,
    0,
  )
}
function focusPhoto(index: number, event: FocusEvent) {
  if ((event.target as HTMLElement).matches(':focus-visible')) show(index)
}
function show(index: number, manual = true) {
  const rail = albumContainer.value
  if (!rail || !images[index]) return
  if (manual) paused.value = true
  // 点击时立即记住目标，平滑滚动经过的照片不能覆盖下一次操作的起点。
  swiping = false
  const wrap = Math.abs(index - active.value) === images.length - 1 && images.length > 2
  active.value = index
  rail.scrollTo({
    left: targets[index] ?? 0,
    behavior: motionPreference?.matches || wrap ? 'auto' : 'smooth',
  })
}
function move(step: number) {
  if (images.length) show((active.value + step + images.length) % images.length)
}
function togglePlayback() {
  paused.value = !paused.value
}
function onVisibilityChange() {
  hidden.value = document.hidden
}
function updateMotionPreference() {
  if (motionPreference?.matches) paused.value = true
}
function schedule() {
  window.clearTimeout(timer)
  if (paused.value || hidden.value || images.length < 2 || loaded.value < images.length) return
  timer = window.setTimeout(() => {
    show((active.value + 1) % images.length, false)
    schedule()
  }, 5000)
}
watch([paused, hidden, loaded], schedule)
onMounted(() => {
  motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)')
  updateMotionPreference()
  motionPreference.addEventListener('change', updateMotionPreference)
  document.addEventListener('visibilitychange', onVisibilityChange)
  resizeObserver = new ResizeObserver(updateBounds)
  if (albumContainer.value) resizeObserver.observe(albumContainer.value)
  updateBounds()
})
onUnmounted(() => {
  window.clearTimeout(timer)
  document.removeEventListener('visibilitychange', onVisibilityChange)
  resizeObserver?.disconnect()
  motionPreference?.removeEventListener('change', updateMotionPreference)
})
</script>

<style scoped>
.album-page {
  container-type: inline-size;
}
button {
  border: 0;
  padding: 0;
  background: none;
  color: var(--brand-primary-dark);
}
.controls,
.filmstrip {
  display: flex;
  align-items: center;
}
.count {
  color: var(--text-secondary);
  margin-right: 16px;
  font-variant-numeric: tabular-nums;
}
.count .section-number {
  font-size: 26px;
  margin-right: 4px;
}
.controls button {
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  font: 28px var(--journal-serif);
}
.controls button:hover {
  background: var(--brand-primary-light);
}
.album-container {
  display: flex;
  gap: 18px;
  width: 100%;
  position: relative;
  height: clamp(260px, min(49svh, (100cqw - 18px) / 3), 490px);
  overflow-x: auto;
  overflow-y: hidden;
  overscroll-behavior-x: contain;
  scroll-snap-type: x mandatory;
  scrollbar-width: none;
}
.photograph {
  cursor: zoom-in;
  scroll-snap-align: center;
  transition: opacity 250ms;
  flex: 0 0 auto;
  max-width: 100%;
  height: 100%;
}
.photograph:not(.selected):not(:hover) {
  opacity: 0.52;
}
.photograph:focus-visible {
  outline-offset: -4px;
}
.photograph img {
  width: auto;
  height: 100%;
  object-fit: contain;
}
.filmstrip {
  justify-content: center;
  gap: 14px;
  border-top: 1px solid var(--border);
  margin-top: 30px;
  padding-top: 24px;
}
.filmstrip button {
  padding: 4px;
  width: min(12%, 98px);
  border: 1px solid transparent;
}
.filmstrip button:hover {
  border-color: var(--border);
}
.filmstrip button[aria-current] {
  border-color: var(--brand-primary);
}
.filmstrip img {
  width: 100%;
  aspect-ratio: 1.5;
  object-fit: cover;
}
.album-status {
  color: var(--text-secondary);
  margin-top: 12px;
  text-align: center;
  font-size: 14px;
}
@media (max-width: 640px) {
  .album-container {
    height: min(65vw, 360px);
    gap: 12px;
  }
  .photograph {
    width: 100%;
  }
  .photograph img {
    margin: auto;
    width: 100%;
  }
  .filmstrip {
    gap: 4px;
    margin-top: 20px;
    padding-top: 16px;
  }
  .filmstrip button {
    width: 19%;
    padding: 2px;
  }
  .filmstrip img {
    aspect-ratio: 1;
  }
  .controls {
    width: 100%;
  }
  .count {
    margin-right: auto;
  }
  .page-heading {
    gap: 8px;
    padding-bottom: 10px;
  }
}
</style>
