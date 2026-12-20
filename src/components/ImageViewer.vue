<template>
  <dialog
    ref="modal"
    aria-label="Image preview"
    @close="onClose"
    @click.self="modal?.close()"
    @keydown.left.prevent="step(-1)"
    @keydown.right.prevent="step(1)"
  >
    <template v-if="current">
      <img :src="current.src" :alt="current.alt" />
      <div class="caption">
        <span>{{ current.alt }}</span>
        <div class="viewer-controls">
          <template v-if="images.length > 1">
            <button aria-label="Previous image" @click="step(-1)">←</button>
            <button aria-label="Next image" @click="step(1)">→</button>
          </template>
          <button aria-label="Close preview" autofocus @click="modal?.close()">×</button>
        </div>
      </div>
    </template>
  </dialog>
</template>
<script setup lang="ts">
import { computed, ref, nextTick } from 'vue'
const props = defineProps<{ images: { src: string; alt: string }[] }>()
const emit = defineEmits<{ close: [index: number] }>()
function onClose() {
  if (index.value !== undefined) emit('close', index.value)
  index.value = undefined
}
const modal = ref<HTMLDialogElement>()
const index = ref<number>()
const current = computed(() => (index.value === undefined ? null : props.images[index.value]))
async function open(at: number) {
  index.value = at
  await nextTick()
  modal.value?.showModal()
}
function step(delta: number) {
  index.value = ((index.value ?? 0) + delta + props.images.length) % props.images.length
}
defineExpose({ open })
</script>
<style scoped>
:global(body:has(dialog[open])) {
  overflow: hidden;
}
dialog {
  margin: auto;
  width: min(1180px, 96vw);
  max-width: none;
  max-height: none;
  border: none;
  padding: 0;
  background: transparent;
  color: white;
}
dialog::backdrop {
  background: rgb(14 23 33 / 0.94);
}
img {
  max-height: 78svh;
  max-width: 100%;
  margin: auto;
  object-fit: contain;
}
.caption {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  padding: 12px 6px 0;
  font-size: 15px;
}
.viewer-controls {
  display: flex;
}
button {
  border: 0;
  background: transparent;
  color: inherit;
  width: 44px;
  height: 44px;
  font: 28px var(--journal-serif);
}
button:hover {
  background: #ffffff24;
}
@media (max-width: 600px) {
  .caption {
    font-size: 13px;
    flex-wrap: wrap;
    gap: 0;
  }
  .viewer-controls {
    margin-left: auto;
  }
  img {
    max-height: 68svh;
  }
}
</style>
