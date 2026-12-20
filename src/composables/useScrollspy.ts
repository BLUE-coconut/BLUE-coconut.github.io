import { watch, type Ref } from 'vue'
import type { TocItem } from '@/blogs/types'

/** 按阅读位置定位标题，支持跳转、反向滚动及页面末尾的短章节。 */
export function useScrollspy(
  containerRef: Ref<HTMLElement | null>,
  toc: Ref<TocItem[]>,
  activeId: Ref<string>,
) {
  watch(
    [containerRef, toc],
    ([container, items], _, onCleanup) => {
      activeId.value = ''
      if (!container || !items.length) return
      const headings = Array.from(container.querySelectorAll('h1[id], h2[id], h3[id]')).reverse()
      let frame = 0
      function update() {
        frame = 0
        const atEnd =
          window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2
        const current = atEnd
          ? headings[0]
          : headings.find((h) => h.getBoundingClientRect().top <= 48)
        activeId.value = current?.id ?? ''
      }
      function schedule() {
        if (!frame) frame = requestAnimationFrame(update)
      }
      schedule()
      window.addEventListener('scroll', schedule, { passive: true })
      window.addEventListener('resize', schedule)
      onCleanup(() => {
        cancelAnimationFrame(frame)
        window.removeEventListener('scroll', schedule)
        window.removeEventListener('resize', schedule)
      })
    },
    { flush: 'post', immediate: true },
  )
}
