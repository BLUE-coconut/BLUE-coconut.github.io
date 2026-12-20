import { describe, it, expect } from 'vitest'

import { mount, flushPromises } from '@vue/test-utils'
import { createMemoryHistory, createRouter } from 'vue-router'
import App from '../App.vue'
import HomeView from '../views/HomeView.vue'

describe('Site navigation', () => {
  function makeRouter() {
    return createRouter({
      history: createMemoryHistory(),
      routes: [
        { path: '/', name: 'home', component: HomeView },
        { path: '/:pathMatch(.*)*', component: { template: '<div>Page content</div>' } },
      ],
    })
  }

  it('renders the profile and all five navigation destinations', async () => {
    const router = makeRouter()
    await router.push('/')
    const wrapper = mount(App, { global: { plugins: [router] } })
    await flushPromises()
    expect(wrapper.find('.journal-brand').text()).toBe('Blue个人网站')
    expect(wrapper.find('.profile-card .head').text()).toContain('HaoLan He')
    expect(wrapper.findAll('.tabs-container a')).toHaveLength(5)
    expect(wrapper.find('.tabs-container [aria-current="page"]').text()).toBe('Home')
    expect(wrapper.find('.sidebar-image img').attributes('src')).toBe('/images/myphoto.jpg')
    wrapper.unmount()
  })

  it('keeps Blogs selected on nested article routes and updates on navigation', async () => {
    const router = makeRouter()
    await router.push('/blog/llm-agent/rag-concepts')
    const wrapper = mount(App, { global: { plugins: [router] } })
    await flushPromises()
    expect(wrapper.find('.tabs-container [aria-current="page"]').text()).toBe('Blogs')
    expect(wrapper.find('.journal-brand').text()).toBe('BlueAI应用思考笔记')
    await router.push('/project')
    await flushPromises()
    expect(wrapper.findAll('.tabs-container [aria-current="page"]')).toHaveLength(1)
    expect(wrapper.find('.tabs-container [aria-current="page"]').text()).toBe('Projects')
    wrapper.unmount()
  })
})
