import type { Meta, StoryObj } from '@storybook/vue3-vite'
import MyButton from '@/components/MyButton/MyButton.vue'

const meta = {
  title: 'MyButton',
  component: MyButton,
  args: {
    label: 'ボタン',
    variant: 'secondary',
    size: 'medium'
  },
  argTypes: {
    variant: {
      control: {
        type: 'inline-radio'
      },
      options: ['primary', 'secondary']
    },
    size: {
      control: {
        type: 'select'
      },
      options: ['small', 'medium', 'large']
    }
  }
} satisfies Meta<typeof MyButton>

export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = {}
