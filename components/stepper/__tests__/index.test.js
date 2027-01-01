import React, { act } from 'react'
import renderer from 'react-test-renderer'
import Stepper from '../index'

describe('Stepper stringMode', () => {
  const renderStepper = (props) => {
    let wrapper
    act(() => {
      wrapper = renderer.create(
        <Stepper
          stringMode
          minusButtonProps={{ testID: 'minus' }}
          plusButtonProps={{ testID: 'plus' }}
          {...props}
        />,
      )
    })
    return wrapper
  }

  it('does not disable plus when value is below max numerically', () => {
    const wrapper = renderStepper({ value: '9', max: '10' })
    expect(wrapper.root.findByProps({ testID: 'plus' }).props.disabled).toBe(
      false,
    )
  })

  it('does not disable minus when value is above min numerically', () => {
    const wrapper = renderStepper({ value: '10', min: '9' })
    expect(wrapper.root.findByProps({ testID: 'minus' }).props.disabled).toBe(
      false,
    )
  })

  it('disables plus at max and minus at min', () => {
    const wrapper = renderStepper({ value: '10', min: '10', max: '10' })
    expect(wrapper.root.findByProps({ testID: 'plus' }).props.disabled).toBe(
      true,
    )
    expect(wrapper.root.findByProps({ testID: 'minus' }).props.disabled).toBe(
      true,
    )
  })
})