import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import AlbumView from '@/views/AlbumView.vue'

describe('Album playback', () => {
  beforeEach(() => {
    vi.useFakeTimers()
    vi.stubGlobal('matchMedia', () => ({
      matches: false,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    }))
    vi.stubGlobal(
      'ResizeObserver',
      class {
        observe() {}
        disconnect() {}
      },
    )
  })

  afterEach(() => {
    vi.useRealTimers()
    vi.unstubAllGlobals()
  })

  async function setup() {
    const album = mount(AlbumView)
    const rail = album.get('.album-container')
    Object.defineProperty(rail.element, 'scrollTo', { value: vi.fn() })
    for (const image of album.findAll('.photograph img')) await image.trigger('load')
    const current = () =>
      album
        .findAll('.filmstrip button')
        .findIndex((button) => button.attributes('aria-current') === 'true')
    const toggle = () => album.get('.controls button:nth-of-type(2)').trigger('click')
    return { album, rail, current, toggle }
  }

  it('advances under a stationary pointer and wraps forward from the final photo', async () => {
    const { album, rail, current, toggle } = await setup()
    await rail.trigger('mouseenter')
    await vi.advanceTimersByTimeAsync(5000)
    expect(current()).toBe(1)
    await album.get('.filmstrip button:last-child').trigger('click')
    await toggle()
    await vi.advanceTimersByTimeAsync(5000)
    expect(current()).toBe(0)
    album.unmount()
    expect(vi.getTimerCount()).toBe(0)
  })

  it('honors rapid clicks and resumes with a full viewing interval', async () => {
    const { album, current, toggle } = await setup()
    const next = album.get('[aria-label="Next photograph"]')
    await next.trigger('click')
    await next.trigger('click')
    expect(current()).toBe(2)
    await vi.advanceTimersByTimeAsync(6000)
    expect(current()).toBe(2)
    await toggle()
    await vi.advanceTimersByTimeAsync(4999)
    expect(current()).toBe(2)
    await vi.advanceTimersByTimeAsync(1)
    expect(current()).toBe(3)
    album.unmount()
  })
})
