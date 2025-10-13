import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import Button from '../ui/Button.vue'

describe('Button', () => {
  it('renders with text', () => {
    const wrapper = mount(Button, { 
      props: { 
        text: 'Test Button',
        variant: 'primary'
      } 
    })
    expect(wrapper.text()).toContain('Test Button')
  })

  it('applies primary variant classes', () => {
    const wrapper = mount(Button, { 
      props: { 
        text: 'Primary Button',
        variant: 'primary'
      } 
    })
    expect(wrapper.classes()).toContain('bg-primary-600')
  })

  it('applies secondary variant classes', () => {
    const wrapper = mount(Button, { 
      props: { 
        text: 'Secondary Button',
        variant: 'secondary'
      } 
    })
    expect(wrapper.classes()).toContain('bg-gray-200')
  })

  it('applies large size classes', () => {
    const wrapper = mount(Button, { 
      props: { 
        text: 'Large Button',
        size: 'lg'
      } 
    })
    expect(wrapper.classes()).toContain('px-6')
    expect(wrapper.classes()).toContain('py-3')
  })

  it('handles click events', async () => {
    const wrapper = mount(Button, { 
      props: { 
        text: 'Clickable Button'
      } 
    })
    
    await wrapper.trigger('click')
    expect(wrapper.emitted('click')).toBeTruthy()
  })

  it('shows loading state', () => {
    const wrapper = mount(Button, { 
      props: { 
        text: 'Loading Button',
        loading: true
      } 
    })
    expect(wrapper.find('[name="clock"]').exists()).toBe(true)
  })
})
