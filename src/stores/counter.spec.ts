// vitest counter test
import { createPinia, setActivePinia } from 'pinia'
import { beforeEach, describe, expect, it } from 'vitest'
import { useCounterStore } from './counter'

// count up test
describe('count up', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
  })

  it('count up', () => {
    const counterStore = useCounterStore()
    counterStore.increment()
    expect(counterStore.count).toBe(1)
  })
})
