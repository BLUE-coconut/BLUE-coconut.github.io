import { effectScope, ref } from 'vue'
import { describe, expect, it } from 'vitest'
import { getCategory, getColumn, posts } from '@/blogs'
import { useBlogPost } from '@/composables/useBlogPost'

describe('博客稿件', () => {
  it.each(posts)('$id 能加载正文、栏目和唯一的目录锚点', (post) => {
    const scope = effectScope()
    try {
      const article = scope.run(() => useBlogPost(ref(post.categoryId), ref(post.id)))!
      expect(article.error.value).toBeNull()
      expect(getCategory(post.categoryId)).toBeDefined()
      expect(getColumn(post)).toBeTruthy()
      const doc = new DOMParser().parseFromString(article.bodyHtml.value, 'text/html')
      const headings = doc.querySelectorAll('h2,h3')
      const ids = article.toc.value.map((item) => item.id)
      expect(headings.length).toBeGreaterThan(0)
      expect(new Set(ids).size).toBe(headings.length)
      expect(ids).not.toContain('')
    } finally {
      scope.stop()
    }
  })

  it('Codex 正文和目录保留中文章号，仅八条技巧使用数字编号', () => {
    const scope = effectScope()
    try {
      const article = scope.run(() => useBlogPost(ref('ai-app'), ref('codex-tips')))!
      const doc = new DOMParser().parseFromString(article.bodyHtml.value, 'text/html')
      expect(Array.from(doc.querySelectorAll('h2'), (h) => h.textContent?.slice(0, 2))).toEqual([
        '一、',
        '二、',
        '三、',
        '四、',
      ])
      expect(Array.from(doc.querySelectorAll('h3 .number'), (n) => n.textContent)).toEqual([
        '01',
        '02',
        '03',
        '04',
        '05',
        '06',
        '07',
        '08',
      ])
      expect(article.toc.value.map((item) => item.text)).toEqual(
        Array.from(doc.querySelectorAll('h2,h3'), (h) => h.textContent?.trim()),
      )
    } finally {
      scope.stop()
    }
  })

  it('Skydive 的栏目独立于站点分类，保留三张原图和三级标题结构', () => {
    const scope = effectScope()
    try {
      const article = scope.run(() => useBlogPost(ref('llm-agent'), ref('skydive')))!
      expect(getColumn(article.postMeta.value!)).toBe('Human-AI Interaction')
      const doc = new DOMParser().parseFromString(article.bodyHtml.value, 'text/html')
      expect(Array.from(doc.images, (img) => img.getAttribute('src'))).toEqual(
        ['01', '02', '03'].map((n) => `/images/blog/skydive/${n}.png`),
      )
      expect(Array.from(doc.querySelectorAll('h2 .number'), (el) => el.textContent)).toEqual([
        '01',
        '02',
        '03',
      ])
      expect(doc.querySelectorAll('h3')).toHaveLength(6)
    } finally {
      scope.stop()
    }
  })
})
