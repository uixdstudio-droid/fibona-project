import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import Heading from '../ui/Heading.vue'

describe('Heading', () => {
  it('renders with default h2 tag (heading-2 variant)', () => {
    const wrapper = mount(Heading, {
      slots: {
        default: 'Test Heading'
      }
    })
    expect(wrapper.element.tagName).toBe('H2')
    expect(wrapper.text()).toContain('Test Heading')
  })

  it('renders with display-1 variant', () => {
    const wrapper = mount(Heading, {
      props: {
        variant: 'display-1'
      },
      slots: {
        default: 'Display Heading'
      }
    })
    expect(wrapper.classes()).toContain('text-4xl')
    expect(wrapper.classes()).toContain('md:text-5xl')
    expect(wrapper.classes()).toContain('lg:text-6xl')
    expect(wrapper.classes()).toContain('font-bold')
  })

  it('renders with heading-2 variant', () => {
    const wrapper = mount(Heading, {
      props: {
        variant: 'heading-2'
      },
      slots: {
        default: 'Section Heading'
      }
    })
    expect(wrapper.classes()).toContain('text-2xl')
    expect(wrapper.classes()).toContain('md:text-3xl')
    expect(wrapper.classes()).toContain('font-bold')
  })

  it('applies primary color', () => {
    const wrapper = mount(Heading, {
      props: {
        color: 'primary'
      },
      slots: {
        default: 'Primary Heading'
      }
    })
    expect(wrapper.classes()).toContain('text-primary-600')
  })

  it('applies center alignment', () => {
    const wrapper = mount(Heading, {
      props: {
        align: 'center'
      },
      slots: {
        default: 'Centered Heading'
      }
    })
    expect(wrapper.classes()).toContain('text-center')
  })

  it('applies custom weight', () => {
    const wrapper = mount(Heading, {
      props: {
        weight: 'extrabold'
      },
      slots: {
        default: 'Bold Heading'
      }
    })
    expect(wrapper.classes()).toContain('font-extrabold')
  })
})
